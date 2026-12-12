import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const sessionCookie = 'chey_session';

export function shopConfigured() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_PUBLISHABLE_KEY);
}

export class ShopRequestError extends Error {
  constructor(public status: number, public code?: string) {
    super(`Shop service returned ${status}`);
  }
}

export async function shopRequest<T>(
  path: string,
  { token, method = 'GET', body, prefer }: {
    token?: string;
    method?: string;
    body?: object;
    prefer?: string;
  } = {},
): Promise<T> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error('Shop services are unavailable');
  const response = await fetch(new URL(path, url), {
    method,
    cache: 'no-store',
    headers: {
      apikey: key,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(prefer ? { Prefer: prefer } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    const detail = await response.json().catch(() => null);
    throw new ShopRequestError(response.status, detail?.message ?? detail?.code);
  }
  const payload = await response.text();
  return (payload ? JSON.parse(payload) : undefined) as T;
}

export async function setSession(token: string, expiresIn: number) {
  (await cookies()).set(sessionCookie, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: expiresIn,
  });
}

export async function clearSession() {
  const jar = await cookies();
  const token = jar.get(sessionCookie)?.value;
  jar.delete(sessionCookie);
  if (token) await shopRequest('/auth/v1/logout?scope=local', { method: 'POST', token }).catch(() => undefined);
}

export async function shopSession() {
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!token || !shopConfigured()) return null;
  const user = await shopRequest<{ id: string; email: string; email_confirmed_at?: string }>('/auth/v1/user', { token })
    .catch(() => null);
  return user?.id && user.email && user.email_confirmed_at ? { user, token } : null;
}

export async function requireSession() {
  const session = await shopSession();
  if (!session) redirect('/login');
  return session;
}

export async function isOwner(token: string) {
  return shopRequest<boolean>('/rest/v1/rpc/chey_is_owner', { token, method: 'POST', body: {} });
}

export async function requireOwner() {
  const session = await requireSession();
  if (!await isOwner(session.token)) redirect('/account');
  return session;
}

export type BlogPost = {
  slug: string;
  title: string;
  body: string;
  published_at: string | null;
};

export function blogDate(date: string) {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'America/New_York' }).format(new Date(date));
}
