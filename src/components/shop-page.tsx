import type { ReactNode } from 'react';
import { AnnouncementBar, Footer, Header } from '@/components';

export function ShopPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      <main className="w-full flex-1 max-w-4xl mx-auto px-6 py-14 md:py-20">
        <h1 className="display text-5xl md:text-6xl mb-8">{title}</h1>
        {children}
      </main>
      <Footer />
    </div>
  );
}

export const shopInput = 'block w-full mt-1 px-4 py-3 bg-cream border border-ink/30 rounded-sm';
export const shopButton = 'inline-block px-6 py-3 bg-moss text-cream hover:bg-ink transition-colors rounded-sm';
