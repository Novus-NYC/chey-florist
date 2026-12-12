import { EventOverview } from '@/components/event-overview';

export const metadata = { title: 'Small Event Flowers | Chey Florist' };

export default function SmallEventsPage() {
  return (
    <EventOverview title="Small events" image="/chey-collection/centerpieces.webp" imageAlt="Five-inch floral cube centerpieces">
      <h2 className="display mb-3 text-3xl">Custom cube centerpieces</h2>
      <ul className="space-y-3">
        <li><strong>4-inch cubes</strong> are $45 each, or $40 each when you order seven or more.</li>
        <li><strong>5-inch cubes</strong> are $55 each, or $50 each when you order seven or more.</li>
      </ul>
    </EventOverview>
  );
}
