import { AnnouncementBar, Footer, Header } from '@/components';

export const metadata = { title: 'Blog | Chey Florist' };

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      <main className="w-full flex-1 max-w-4xl mx-auto px-6 py-16 md:py-24">
        <h1 className="display text-5xl md:text-6xl mb-6">Chey Florist blog</h1>
        <p className="serif text-xl">Check back for our first post.</p>
      </main>
      <Footer />
    </div>
  );
}
