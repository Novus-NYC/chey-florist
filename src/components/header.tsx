'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { occasionLinks } from '@/lib/chey-catalog';
import { eventLinks } from '@/lib/event-links';

const links = [
  ['Gifts', '/collections/gifts'],
  ['Blog', '/blog'],
  ['Account', '/account'],
] as const;

const categoryLinks = [...occasionLinks, ['All flowers', '/collections/all']] as const;

function NavDropdown({ label, items, mobile = false, onNavigate }: {
  label: string;
  items: readonly (readonly [string, string])[];
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const details = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  return (
    <details
      ref={details}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !event.currentTarget.open) return;
        event.preventDefault();
        event.currentTarget.open = false;
        trigger.current?.focus();
      }}
    >
      <summary ref={trigger} className={mobile ? 'display text-2xl cursor-pointer' : 'eyebrow cursor-pointer'}>
        {label}
      </summary>
      <ul className={mobile
        ? 'pl-4 pt-2 space-y-2'
        : 'absolute left-0 top-full mt-3 z-10 bg-cream text-ink shadow-lg border border-gold/50 p-4 w-52 space-y-3'}>
        {items.map(([name, href]) => (
          <li key={href}>
            <Link href={href} aria-current={pathname === href ? 'page' : undefined}
              className={mobile ? 'block' : 'link-edit'} onNavigate={() => {
                if (details.current) details.current.open = false;
                onNavigate?.();
              }}>
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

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
    <header className={`sticky top-0 z-50 ${scrolled || isMenuOpen ? 'bg-moss border-b border-gold/60' : 'bg-moss'}`}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 text-cream">
        <div className="flex items-center justify-between gap-6 min-h-20">
          <Link href="/" className="display text-3xl md:text-4xl tracking-tight text-[#f0c66f]">
            Chey <span className="italiana italic font-normal">Florist</span>
          </Link>

          <nav className="hidden md:flex items-center gap-5 lg:gap-7" aria-label="Main navigation">
            <NavDropdown label="Categories" items={categoryLinks} />
            <NavDropdown label="Events" items={eventLinks} />
            {links.map(([label, href]) => (
              <Link key={href} href={href} className="eyebrow link-edit">{label}</Link>
            ))}
          </nav>

          <button type="button" onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen} aria-controls="mobile-navigation"
            className="md:hidden eyebrow border border-gold/70 rounded-full px-4 py-2">
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {isMenuOpen && (
          <nav id="mobile-navigation" aria-label="Main navigation"
            className="md:hidden pb-6 pt-3 space-y-3 border-t border-gold/30 max-h-[70vh] overflow-auto">
            <NavDropdown mobile label="Categories" items={categoryLinks} onNavigate={() => setIsMenuOpen(false)} />
            <NavDropdown mobile label="Events" items={eventLinks} onNavigate={() => setIsMenuOpen(false)} />
            {links.map(([label, href]) => (
              <Link key={href} href={href} onNavigate={() => setIsMenuOpen(false)}
                className="block display text-2xl text-cream hover:text-gold">{label}</Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
