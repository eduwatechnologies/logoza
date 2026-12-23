'use client';

import { useMemo, useState } from 'react';
import type { BrandSummary } from '@/lib/shared';
import { publicLogoUrl } from '@/lib/api';
import { CATEGORY_LABELS } from '@/lib/curated';
import { BrandLogo } from './BrandLogo';
import { CopyButton } from './CopyButton';

const CARD = 'rounded-2xl border border-white/10 bg-white/[0.03]';
const SIZES = [32, 64, 128, 256];

interface BrandKitClientProps {
  brands: BrandSummary[];
  loadError?: boolean;
}

export function BrandKitClient({ brands, loadError = false }: BrandKitClientProps) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<BrandSummary | null>(null);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = needle
      ? brands.filter(
          (brand) =>
            brand.name.toLowerCase().includes(needle) ||
            brand.slug.includes(needle) ||
            brand.domains.some((domain) => domain.includes(needle))
        )
      : brands;
    return list.slice(0, 24);
  }, [brands, query]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Get a brand kit</h1>
        <p className="mt-1 text-sm text-white/50">
          Pick a brand to pull its logo, colour, and metadata in one place.
        </p>
      </div>

      {selected ? (
        <BrandKit brand={selected} onClose={() => setSelected(null)} />
      ) : (
        <>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a brand by name, domain, or bank code…"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-brand-500 focus:bg-white/[0.07]"
          />

          {loadError && brands.length === 0 ? (
            <p className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-8 text-center text-sm text-white/50">
              Could not reach the API. Start it with <code className="font-mono">npm run dev:api</code>.
            </p>
          ) : results.length === 0 ? (
            <p className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-8 text-center text-sm text-white/50">
              No brands match your search.
            </p>
          ) : (
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {results.map((brand) => (
                <li key={brand.slug}>
                  <button
                    type="button"
                    onClick={() => setSelected(brand)}
                    className="flex w-full flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-5 text-center transition hover:border-brand-500/40 hover:bg-white/[0.05]"
                  >
                    <span className="grid h-16 w-16 place-items-center rounded-lg border border-white/10 bg-white/[0.04]">
                      <BrandLogo slug={brand.slug} name={brand.name} color={brand.color} size={44} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium text-white">{brand.name}</span>
                      <span className="block truncate text-xs text-white/50">
                        {brand.domains[0] ?? brand.slug}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}

function BrandKit({ brand, onClose }: { brand: BrandSummary; onClose: () => void }) {
  const primary = brand.color ?? '#3f3f46';

  return (
    <div className={`${CARD} overflow-hidden`}>
      <div className="flex items-center justify-between border-b border-white/10 p-6">
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
            <BrandLogo slug={brand.slug} name={brand.name} color={brand.color} size={40} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">{brand.name}</h2>
            <p className="text-sm text-white/50">
              {CATEGORY_LABELS[brand.category]} · {brand.domains[0] ?? brand.slug}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white/70 transition hover:bg-white/5 hover:text-white"
        >
          Change brand
        </button>
      </div>

      <div className="space-y-6 p-6">
        <div>
          <h3 className="text-xs font-medium uppercase tracking-wide text-white/40">Logo</h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div className="grid h-28 place-items-center rounded-xl border border-white/10 bg-white">
              <BrandLogo slug={brand.slug} name={brand.name} size={64} />
            </div>
            <div className="grid h-28 place-items-center rounded-xl border border-white/10 bg-black">
              <BrandLogo slug={brand.slug} name={brand.name} size={64} />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-medium uppercase tracking-wide text-white/40">Sizes</h3>
          <div className="mt-3 flex flex-wrap items-end gap-6">
            {SIZES.map((size) => (
              <div key={size} className="flex flex-col items-center gap-2">
                <div className="grid h-16 w-16 place-items-center rounded-lg border border-white/10 bg-white/[0.04]">
                  <BrandLogo slug={brand.slug} name={brand.name} size={Math.min(size, 48)} />
                </div>
                <span className="text-xs text-white/40">{size}px</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="text-xs font-medium uppercase tracking-wide text-white/40">Brand colour</h3>
            <div className="mt-3 flex items-center gap-3">
              <span
                className="inline-block h-8 w-8 rounded-lg border border-white/15"
                style={{ background: primary }}
              />
              <span className="font-mono text-sm text-white">{primary}</span>
              <CopyButton
                value={primary}
                className="border border-white/15 bg-white/5 text-white hover:bg-white/10"
              />
            </div>
          </div>
          <div>
            <h3 className="text-xs font-medium uppercase tracking-wide text-white/40">Logo URL</h3>
            <div className="mt-3">
              <CopyButton
                value={publicLogoUrl(brand.slug, { size: 256, format: 'png' })}
                label="Copy PNG URL"
                className="border border-white/15 bg-white/5 text-white hover:bg-white/10"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
