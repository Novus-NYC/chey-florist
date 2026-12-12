import { redirect } from 'next/navigation';
import { ShopPage } from '@/components/shop-page';
import { shopConfigured, shopSession } from '@/lib/shop-server';
import { LoginForm } from './login-form';

export const metadata = { title: 'Sign in | Chey Florist', robots: { index: false } };

export default async function LoginPage() {
  if (await shopSession()) redirect('/account');
  return (
    <ShopPage title="Sign in">
      {shopConfigured() ? (
        <>
          <p className="serif text-lg mb-6">Use your email to sign in or create a Chey Florist account.</p>
          <LoginForm />
        </>
      ) : <p>Account sign-in is currently unavailable.</p>}
    </ShopPage>
  );
}
