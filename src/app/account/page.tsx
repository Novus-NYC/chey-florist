import Link from 'next/link';
import { ShopPage } from '@/components/shop-page';
import { isOwner, requireSession, shopRequest } from '@/lib/shop-server';
import { formatUsd } from '@/lib/format';
import { signOut } from './actions';

type Purchase = {
  reference: string;
  description: string;
  purchased_on: string;
  paid_cents: number;
  redeemed_cents: number;
};

type RewardBalance = { available_cents: number; toward_next_cents: number };

export const metadata = { title: 'Account | Chey Florist', robots: { index: false } };

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { user, token } = await requireSession();
  const query = await searchParams;
  const page = typeof query.page === 'string' && /^\d{1,5}$/.test(query.page) ? Number(query.page) : 0;
  const owner = await isOwner(token);
  const [[balance], purchases] = owner ? [[], []] : await Promise.all([
    shopRequest<RewardBalance[]>('/rest/v1/rpc/chey_reward_balance', { token, method: 'POST', body: {} }),
    shopRequest<Purchase[]>(
      `/rest/v1/chey_purchases?select=reference,description,purchased_on,paid_cents,redeemed_cents&order=purchased_on.desc,recorded_at.desc,reference&limit=21&offset=${page * 20}`,
      { token },
    ),
  ]);

  return (
    <ShopPage title="Your account">
      <div className="flex flex-wrap items-center gap-6 mb-8">
        <p>{user.email}</p>
        {owner && <Link href="/owner" className="underline">Owner dashboard</Link>}
        <form action={signOut}><button className="underline">Sign out</button></form>
      </div>
      {balance && (
        <>
          <section className="bg-bone/70 border border-moss/20 p-6 mb-10">
            <h2 className="display text-3xl mb-3">Rewards</h2>
            <p className="display text-4xl text-moss mb-3">{formatUsd(balance.available_cents / 100)} available</p>
            <p>Earn $5 off for every $50 spent on merchandise. You’re {formatUsd((5000 - balance.toward_next_cents) / 100)} away from your next reward.</p>
            {balance.available_cents > 0 && <p className="mt-3">Ask the florist to apply your reward when ordering.</p>}
          </section>
          <section>
            <h2 className="display text-3xl mb-4">Purchase history</h2>
            {purchases.length === 0 ? <p>No purchases on this page.</p> : (
              <ul className="divide-y divide-ink/15 border-y border-ink/15">
                {purchases.slice(0, 20).map((purchase) => (
                  <li key={purchase.reference} className="py-4 flex flex-wrap justify-between gap-2">
                    <div>
                      <p className="font-medium">{purchase.description}</p>
                      <p className="text-sm text-ink/70">{purchase.purchased_on} · Order {purchase.reference}</p>
                    </div>
                    <div>
                      <p>{formatUsd(purchase.paid_cents / 100)} paid</p>
                      {purchase.redeemed_cents > 0 && <p className="text-sm text-ink/70">{formatUsd(purchase.redeemed_cents / 100)} reward applied</p>}
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex gap-5 mt-4">
              {page > 0 && <Link href={`/account?page=${page - 1}`} className="underline">Previous page</Link>}
              {purchases.length > 20 && <Link href={`/account?page=${page + 1}`} className="underline">Next page</Link>}
            </div>
          </section>
        </>
      )}
    </ShopPage>
  );
}
