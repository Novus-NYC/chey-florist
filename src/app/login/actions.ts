'use server';

import { redirect } from 'next/navigation';
import { setSession, shopConfigured, shopRequest } from '@/lib/shop-server';

type LoginState = { step: 'email' | 'code'; email?: string; message?: string };

export async function loginAction(state: LoginState, form: FormData): Promise<LoginState> {
  if (!shopConfigured()) return { ...state, message: 'Sign-in is currently unavailable.' };
  const intent = form.get('intent');
  if (intent === 'restart') return { step: 'email' };
  if (intent !== 'request' && intent !== 'verify') return { step: 'email' };

  const email = String(form.get('email') ?? '').trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { step: 'email', message: 'Enter a valid email address.' };
  }

  if (intent === 'request') {
    try {
      await shopRequest('/auth/v1/otp', { method: 'POST', body: { email, create_user: true } });
      return { step: 'code', email };
    } catch {
      return { ...state, message: 'The code could not be sent. Wait a moment and try again.' };
    }
  }

  const code = String(form.get('code') ?? '').trim();
  if (!/^\d{6,10}$/.test(code)) return { step: 'code', email, message: 'Enter the code from your email.' };

  try {
    const result = await shopRequest<{ access_token: string; expires_in: number }>('/auth/v1/verify', {
      method: 'POST', body: { email, token: code, type: 'email' },
    });
    if (!result.access_token || !Number.isSafeInteger(result.expires_in) || result.expires_in <= 0) {
      throw new Error('Invalid session from auth provider');
    }
    await setSession(result.access_token, result.expires_in);
  } catch {
    return { step: 'code', email, message: 'That code is invalid or expired. Try again or request a new code.' };
  }
  redirect('/account');
}
