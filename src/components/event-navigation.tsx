'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const eventLinks = [
  { label: 'Prom', href: '/wedding-events/prom' },
  { label: 'Weddings', href: '/wedding-events' },
  { label: 'Small Events', href: '/wedding-events/small-events' },
];

export function EventNavigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Event categories" className="border-b border-ink/15 bg-bone/50">
      <div className="mx-auto flex max-w-[1400px] gap-x-6 overflow-x-auto px-6 sm:gap-x-10 lg:px-10">
        {eventLinks.map(({ href, label }) => {
          const current = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={current ? 'page' : undefined}
              className={`serif shrink-0 border-b-2 py-4 text-lg transition-colors ${current
                ? 'border-moss font-semibold text-moss'
                : 'border-transparent text-ink/75 hover:border-ink/40 hover:text-ink'}`}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
