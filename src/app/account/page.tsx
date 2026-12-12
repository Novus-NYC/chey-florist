import Link from 'next/link';
import { ShopPage } from '@/components/shop-page';
import { isOwner, requireSession } from '@/lib/shop-server';
import { signOut } from './actions';

export const metadata = { title: 'Account | Chey Florist', robots: { index: false } };

export default async function AccountPage() {
  const { user, token } = await requireSession();
  const owner = await isOwner(token);
  return (
    <ShopPage title="Your account">
      <div className="flex flex-wrap items-center gap-6 mb-8">
        <p>{user.email}</p>
        {owner && <Link href="/owner" className="underline">Owner dashboard</Link>}
        <form action={signOut}><button className="underline">Sign out</button></form>
      </div>
    </ShopPage>
  );
}
