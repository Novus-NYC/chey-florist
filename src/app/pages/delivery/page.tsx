import { Header, Footer, AnnouncementBar } from '@/components';
import { DeliveryLookup } from '@/components/delivery-lookup';
import { deliveryFees } from '@/lib/delivery';
import { formatUsd } from '@/lib/format';

export default function DeliveryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      <main className="w-full max-w-3xl mx-auto px-6 py-16">
        <h1 className="display text-5xl md:text-6xl mb-4">Local delivery</h1>
        <p className="serif text-lg mb-8">Chey Florist delivers to the Staten Island ZIP codes below.</p>
        <DeliveryLookup />
        <table className="w-full text-left border-collapse">
          <caption className="sr-only">Local delivery rates</caption>
          <thead>
            <tr className="border-b border-ink/30">
              <th scope="col" className="py-3">Delivery ZIP code</th>
              <th scope="col" className="py-3 text-right">Fee</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(deliveryFees).map(([zip, fee]) => (
              <tr key={zip} className="border-b border-ink/10">
                <td className="py-3">{zip}</td>
                <td className="py-3 text-right">{formatUsd(fee)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="serif mt-8">
          Lead times vary by arrangement. Call <a className="underline" href="tel:+19292167775">(929) 216-7775</a> to confirm your date.
        </p>
      </main>
      <Footer />
    </div>
  );
}
