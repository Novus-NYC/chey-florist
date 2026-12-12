'use client';

import { useActionState, useEffect, useRef } from 'react';
import { shopButton, shopInput } from '@/components/shop-page';
import { recordPurchase } from './actions';

export function PurchaseForm() {
  const [state, action, pending] = useActionState(recordPurchase, { success: false, message: '' });
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.success) form.current?.reset();
  }, [state]);

  return (
    <form ref={form} action={action} className="grid gap-4 sm:grid-cols-2">
      <label>Customer email<input className={shopInput} type="email" name="email" maxLength={254} required /></label>
      <label>Order reference<input className={shopInput} name="reference" maxLength={100} required /></label>
      <label className="sm:col-span-2">Purchased items<input className={shopInput} name="description" maxLength={300} required /></label>
      <label>Purchase date<input className={shopInput} type="date" name="date" required /></label>
      <label>Merchandise paid ($)<input className={shopInput} type="number" name="paid" step="0.01" min="0" max="100000" required /></label>
      <label>Rewards applied ($)<input className={shopInput} type="number" name="rewards" step="5" min="0" max="100000" defaultValue="0" /></label>
      <p className="self-end text-sm">Enter the amount paid after discounts, before tax and delivery.</p>
      <div className="sm:col-span-2">
        <button className={shopButton} disabled={pending}>Record purchase</button>
        {state.message && <p className="mt-3" role="status">{state.message}</p>}
      </div>
    </form>
  );
}
