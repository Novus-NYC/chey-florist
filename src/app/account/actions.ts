'use server';

import { redirect } from 'next/navigation';
import { clearSession } from '@/lib/shop-server';

export async function signOut() {
  await clearSession();
  redirect('/login');
}
