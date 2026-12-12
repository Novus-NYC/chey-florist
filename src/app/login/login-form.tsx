'use client';

import { useActionState } from 'react';
import { shopButton, shopInput } from '@/components/shop-page';
import { loginAction } from './actions';

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, { step: 'email' });
  const verifying = state.step === 'code';

  return (
    <form action={action} className="max-w-md space-y-5">
      {verifying ? (
        <>
          <input type="hidden" name="email" value={state.email} />
          <p>Enter the sign-in code sent to <strong>{state.email}</strong>.</p>
          <label className="block">Sign-in code
            <input name="code" className={shopInput} autoComplete="one-time-code"
              inputMode="numeric" required minLength={6} maxLength={10} pattern="[0-9]{6,10}" />
          </label>
        </>
      ) : (
        <label className="block">Email address
          <input name="email" type="email" className={shopInput} autoComplete="email" maxLength={254} required />
        </label>
      )}
      {state.message && <p role="alert" className="text-oxblood">{state.message}</p>}
      <div className="flex flex-wrap gap-4">
        <button type="submit" name="intent" value={verifying ? 'verify' : 'request'}
          className={shopButton} disabled={pending}>{verifying ? 'Sign in' : 'Email me a code'}</button>
        {verifying && (
          <button type="submit" name="intent" value="restart" formNoValidate disabled={pending}
            className="underline">Use a different email or request a new code</button>
        )}
      </div>
    </form>
  );
}
