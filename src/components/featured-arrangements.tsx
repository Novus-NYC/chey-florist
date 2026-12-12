import Link from 'next/link';
import Image from 'next/image';
import { featuredArrangements } from '@/lib/chey-catalog';
import { formatUsd } from '@/lib/format';

export function FeaturedArrangements({ category }: { category?: string }) {
  const arrangements = featuredArrangements.filter((product) => !category || product.category === category);
  if (!arrangements.length) return null;

  return (
    <section aria-label="Featured arrangements" className="max-w-[1400px] mx-auto px-6 lg:px-10 py-12 md:py-16">
      <h2 className="sd-rise-soft display text-4xl md:text-5xl mb-6">Featured arrangements</h2>
      <div className={category ? '' : 'grid gap-5 md:grid-cols-2'}>
        {arrangements.map((product) => (
          <Link key={product.slug} href={`/products/${product.slug}`}
            className="group flex overflow-hidden border border-moss/20 bg-bone/60 hover:border-moss transition-colors">
            {product.imagePaths[0] && (
              <div className="relative w-[45%] shrink-0 min-h-56 overflow-hidden">
                <div className="absolute inset-0 sd-mask">
                  <Image src={product.imagePaths[0]} alt={product.name} fill className="object-cover" sizes="(min-width: 768px) 24vw, 45vw" />
                </div>
              </div>
            )}
            <div className="sd-rise-soft self-center p-4 sm:p-7 md:p-8">
              <h3 className="display text-3xl text-moss mb-2">{product.name}</h3>
              <p className="serif text-ink/80">{product.leadTime} · From {formatUsd(product.price)}</p>
              <span className="eyebrow link-edit inline-block mt-5">View arrangement →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
