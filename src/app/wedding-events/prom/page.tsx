import { EventOverview } from '@/components/event-overview';

export const metadata = { title: 'Prom Flowers | Chey Florist' };

export default function PromPage() {
  return (
    <EventOverview title="Prom flowers" image="/chey-collection/prom-corsage.webp" imageAlt="White floral wrist corsage">
      <dl className="divide-y divide-ink/15 border-y border-ink/15">
        <div className="flex justify-between gap-4 py-3"><dt>Corsages</dt><dd>$30</dd></div>
        <div className="flex justify-between gap-4 py-3"><dt>Boutonnières</dt><dd>$20</dd></div>
        <div className="flex justify-between gap-4 py-3"><dt>Prom bouquets</dt><dd>By request</dd></div>
      </dl>
    </EventOverview>
  );
}
