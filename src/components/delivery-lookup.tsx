'use client';

import { useState } from 'react';
import { deliveryFee } from '@/lib/delivery';
import { formatUsd } from '@/lib/format';

export function DeliveryLookup() {
  const [result, setResult] = useState('');
  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      const zip = String(new FormData(event.currentTarget).get('zip')).trim();
      const fee = deliveryFee(zip);
      setResult(fee === undefined
        ? `We don’t offer delivery to ${zip}.`
        : `Delivery to ${zip} costs ${formatUsd(fee)}.`);
    }} className="mb-8">
      <label className="block font-medium mb-2" htmlFor="delivery-zip">Recipient ZIP code</label>
      <div className="flex flex-wrap gap-3">
        <input id="delivery-zip" name="zip" inputMode="numeric" autoComplete="postal-code"
          required pattern="[0-9]{5}" maxLength={5} minLength={5} placeholder="10301"
          className="border border-ink/25 bg-cream px-4 py-2 w-36" />
        <button className="bg-moss text-cream px-5 py-2">Check delivery</button>
      </div>
      <p className="mt-3" role="status">{result}</p>
    </form>
  );
}
