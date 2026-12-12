create table public.chey_purchases (
  reference text primary key check (length(trim(reference)) between 1 and 100),
  customer_id uuid not null references auth.users(id) on delete cascade,
  description text not null check (length(trim(description)) between 1 and 300),
  paid_cents integer not null check (paid_cents between 0 and 10000000),
  redeemed_cents integer not null default 0 check (
    redeemed_cents between 0 and 10000000 and redeemed_cents % 500 = 0 and paid_cents + redeemed_cents > 0
  ),
  purchased_on date not null,
  recorded_at timestamptz not null default now()
);

create index chey_purchases_customer_history on public.chey_purchases (customer_id, purchased_on desc, recorded_at desc);
alter table public.chey_purchases enable row level security;
revoke all on public.chey_purchases from anon, authenticated;
grant select on public.chey_purchases to authenticated;

create policy chey_read_own_purchases on public.chey_purchases for select to authenticated
  using (customer_id = (select auth.uid()) or (select public.chey_is_owner()));

create function public.chey_reward_balance()
returns table (available_cents bigint, toward_next_cents bigint)
language sql stable security invoker
set search_path = ''
as $$
  select coalesce(sum(paid_cents), 0) / 5000 * 500 - coalesce(sum(redeemed_cents), 0),
    coalesce(sum(paid_cents), 0) % 5000
  from public.chey_purchases
  where customer_id = auth.uid();
$$;

revoke all on function public.chey_reward_balance() from public, anon;
grant execute on function public.chey_reward_balance() to authenticated;

create function public.chey_record_purchase(
  buyer_email text, order_reference text, order_description text, net_paid integer,
  reward_used integer, order_date date
)
returns void
language plpgsql security definer
set search_path = ''
as $$
declare
  buyer_id uuid;
  rewards_available bigint;
  existing public.chey_purchases%rowtype;
begin
  if not public.chey_is_owner() then
    raise insufficient_privilege;
  end if;

  select u.id into buyer_id from auth.users u
  where lower(u.email) = lower(trim(buyer_email)) and u.email_confirmed_at is not null
    and not exists (select 1 from chey_private.owners o where o.user_id = u.id)
  for update;
  if not found then
    raise exception using errcode = 'P0001', message = 'CUSTOMER_NOT_FOUND';
  end if;

  select * into existing from public.chey_purchases where reference = trim(order_reference);
  if found then
    if existing.customer_id = buyer_id and existing.description = trim(order_description)
      and existing.paid_cents = net_paid and existing.redeemed_cents = reward_used
      and existing.purchased_on = order_date then
      return;
    end if;
    raise unique_violation using message = 'REFERENCE_ALREADY_USED';
  end if;

  select coalesce(sum(paid_cents), 0) / 5000 * 500 - coalesce(sum(redeemed_cents), 0)
    into rewards_available from public.chey_purchases where customer_id = buyer_id;
  if reward_used > rewards_available then
    raise exception using errcode = 'P0001', message = 'INSUFFICIENT_REWARD';
  end if;

  if order_date > (now() at time zone 'America/New_York')::date then
    raise check_violation using message = 'FUTURE_PURCHASE_DATE';
  end if;

  insert into public.chey_purchases (reference, customer_id, description, paid_cents, redeemed_cents, purchased_on)
  values (trim(order_reference), buyer_id, trim(order_description), net_paid, reward_used, order_date);
end;
$$;

revoke all on function public.chey_record_purchase(text, text, text, integer, integer, date) from public, anon;
grant execute on function public.chey_record_purchase(text, text, text, integer, integer, date) to authenticated;
