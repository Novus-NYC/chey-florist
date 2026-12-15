import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function EventOverview({ title, image, imageAlt, children }: {
  title: string;
  image: string;
  imageAlt: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto grid max-w-[1200px] gap-10 px-6 py-12 md:grid-cols-2 md:items-center md:py-16 lg:gap-16">
      <div>
        <h1 className="sd-rise-soft display mb-6 text-5xl text-moss md:text-7xl">{title}</h1>
        <div className="sd-rise-soft serif text-lg leading-relaxed">{children}</div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/contact" className="eyebrow rounded-full bg-ink px-6 py-4 text-cream">Get in touch</Link>
          <a href="tel:+19292167775" className="eyebrow link-edit">Call (929) 216-7775</a>
        </div>
      </div>
      <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden md:justify-self-end">
        <div className="absolute inset-0 sd-mask">
          <div className="absolute inset-0 sd-zoom">
            <Image src={image} alt={imageAlt} fill className="object-cover" sizes="(min-width: 768px) 44vw, 90vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
