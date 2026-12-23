'use client';

import { CURATED_BRANDS } from '@/lib/curated';
import { BrandLogo } from './BrandLogo';

export function LogoStrip() {
  // Duplicated once so the marquee loops seamlessly at translateX(-50%).
  const items = [...CURATED_BRANDS, ...CURATED_BRANDS];

  return (
    <section className="border-y border-white/10 bg-white/[0.02] py-10">
      <p className="text-center text-xs font-semibold uppercase tracking-widest text-white/40">
        Logos ready to drop in
      </p>

      <div className="group relative mt-6 overflow-hidden">
        <div className="flex w-max animate-marquee gap-6 group-hover:[animation-play-state:paused]">
          {items.map((brand, index) => (
            <div
              key={`${brand.slug}-${index}`}
              className="flex h-20 w-40 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-4"
            >
              <BrandLogo slug={brand.slug} name={brand.name} size={56} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
