create schema if not exists chey_private;
revoke all on schema chey_private from public, anon, authenticated;

create table chey_private.owners (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create function public.chey_is_owner()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (select 1 from chey_private.owners where user_id = auth.uid());
$$;

revoke all on function public.chey_is_owner() from public, anon;
grant execute on function public.chey_is_owner() to authenticated;

create table public.chey_blog_posts (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) <= 100),
  title text not null check (length(trim(title)) between 1 and 160),
  body text not null check (length(trim(body)) between 1 and 20000),
  published_at timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.chey_blog_posts enable row level security;
revoke all on public.chey_blog_posts from anon, authenticated;
grant select on public.chey_blog_posts to anon, authenticated;
grant insert, update on public.chey_blog_posts to authenticated;

create policy chey_read_published_posts on public.chey_blog_posts
  for select to anon, authenticated using (published_at <= now());

create policy chey_owner_read_posts on public.chey_blog_posts
  for select to authenticated using ((select public.chey_is_owner()));

create policy chey_owner_insert_posts on public.chey_blog_posts
  for insert to authenticated with check ((select public.chey_is_owner()));

create policy chey_owner_update_posts on public.chey_blog_posts
  for update to authenticated using ((select public.chey_is_owner()))
  with check ((select public.chey_is_owner()));

create function public.chey_customers(page_number integer)
returns table (id uuid, email text, created_at timestamptz)
language sql stable security definer
set search_path = ''
as $$
  select u.id, u.email::text, u.created_at
  from auth.users u
  where public.chey_is_owner()
    and u.email_confirmed_at is not null
    and not exists (select 1 from chey_private.owners o where o.user_id = u.id)
  order by u.created_at desc, u.id
  limit 51 offset greatest(0, least(page_number, 100000)) * 50;
$$;

revoke all on function public.chey_customers(integer) from public, anon;
grant execute on function public.chey_customers(integer) to authenticated;
