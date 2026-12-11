'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { occasionLinks } from '@/lib/chey-catalog';

const links = [
  ['Events', '/wedding-events'],
  ['Gifts', '/collections/gifts'],
  ['Blog', '/blog'],
  ['Account', '/account'],
] as const;

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 ${scrolled || isMenuOpen ? 'bg-cream/95 backdrop-blur-md border-b border-ink/10' : ''}`}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between gap-6 min-h-20">
          <Link href="/" className="display text-2xl md:text-[28px] tracking-tight">
            Chey <span className="italiana italic font-normal">Florist</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            <details className="relative">
              <summary className="eyebrow cursor-pointer">Categories</summary>
              <ul className="absolute left-0 top-full mt-3 bg-cream shadow-lg border border-ink/10 p-4 w-52 space-y-3">
                {occasionLinks.map(([label, href]) => (
                  <li key={href}><Link href={href} className="link-edit">{label}</Link></li>
                ))}
                <li><Link href="/collections/all" className="link-edit">All flowers</Link></li>
              </ul>
            </details>
            {links.map(([label, href]) => (
              <Link key={href} href={href} className="eyebrow link-edit">{label}</Link>
            ))}
          </nav>

          <button type="button" onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen} aria-controls="mobile-navigation"
            className="md:hidden eyebrow border border-ink/50 rounded-full px-4 py-2">
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {isMenuOpen && (
          <nav id="mobile-navigation" aria-label="Main navigation"
            className="md:hidden pb-6 pt-3 space-y-3 border-t border-ink/10 max-h-[70vh] overflow-auto">
            <details>
              <summary className="display text-2xl cursor-pointer">Categories</summary>
              <ul className="pl-4 pt-2 space-y-2">
                {[...occasionLinks, ['All flowers', '/collections/all']].map(([label, href]) => (
                  <li key={href}><Link href={href} className="block">{label}</Link></li>
                ))}
              </ul>
            </details>
            {links.map(([label, href]) => (
              <Link key={href} href={href} className="block display text-2xl text-ink/90 hover:text-moss">{label}</Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
