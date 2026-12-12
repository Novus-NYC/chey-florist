import type { ReactNode } from 'react';
import { AnnouncementBar, Footer, Header } from '@/components';
import { EventNavigation } from '@/components/event-navigation';

export default function EventsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      <EventNavigation />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
