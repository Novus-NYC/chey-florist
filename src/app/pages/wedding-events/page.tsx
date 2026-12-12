import { permanentRedirect } from 'next/navigation';

export default function LegacyEventsPage() {
  permanentRedirect('/wedding-events');
}
