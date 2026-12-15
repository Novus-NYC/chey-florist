import Image from 'next/image';
import Link from 'next/link';

interface HeroBannerProps {
  title: string;
  subtitle?: string;
  imagePath?: string;
  ctaText?: string;
  ctaLink?: string;
}

export function HeroBanner({ imagePath, ctaText, ctaLink }: HeroBannerProps) {
  return (
    <section className="home-hero relative overflow-hidden bg-moss text-cream">
      <div aria-hidden="true" className="hero-botanical hero-botanical-left" />
      <div aria-hidden="true" className="hero-botanical hero-botanical-right" />
      <div className="home-hero-inner relative z-10 mx-auto w-full max-w-[1400px] px-6 lg:px-10 pb-6">
        <div className="border-t border-gold/70 pt-4 eyebrow text-cream/85">509 Forest Avenue · Staten Island</div>
        <div className="home-hero-content grid items-center gap-5 py-5 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 lg:pl-12">
            <p className="eyebrow text-[#f0c66f] mb-3 lg:mb-7">Locally arranged · Staten Island</p>
            <h1 className="display text-[#f0c66f] font-light leading-[0.9] text-5xl sm:text-6xl lg:text-[clamp(3.5rem,7vw,7rem)]">
              Life in<br /><span className="italiana italic">full bloom.</span>
            </h1>
            <p className="serif text-xl md:text-2xl mt-4 lg:mt-7 max-w-md leading-snug">
              Thoughtfully designed flowers for every occasion, by your local Staten Island florist.
            </p>
            <div className="mt-5 lg:mt-9 flex flex-wrap items-center gap-8">
              {ctaText && ctaLink && <Link href={ctaLink} className="eyebrow bg-oxblood text-cream px-8 py-5 hover:bg-[#a11735] transition-colors">Shop flowers</Link>}
              <Link href="/about" className="eyebrow border-b border-gold pb-2">Our story</Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="home-hero-image relative overflow-hidden border border-gold">
              {imagePath && <Image src={imagePath} alt="Flowers arranged by Chey Florist" fill priority className="object-cover" sizes="(min-width: 1024px) 58vw, 100vw" />}
            </div>
            <p className="eyebrow mt-4 text-center text-[#f0c66f]">Hand-arranged in Staten Island</p>
          </div>
        </div>
      </div>
    </section>
  );
}
