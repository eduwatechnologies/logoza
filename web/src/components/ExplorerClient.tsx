'use client';

import { useMemo, useState, type ReactNode } from 'react';
import type { BrandCategory, BrandSummary } from '@/lib/shared';
import { BRAND_CATEGORIES } from '@/lib/shared';
import { CATEGORY_LABELS } from '@/lib/curated';
import { BrandLogo } from './BrandLogo';
import { BrandDetail } from './BrandDetail';

type CategoryFilter = 'all' | BrandCategory;

const FILTERS: CategoryFilter[] = ['all', ...BRAND_CATEGORIES];

interface ExplorerClientProps {
  initialBrands: BrandSummary[];
  loadError?: boolean;
  /** Pre-fills the search box, e.g. from the dashboard header's ?q= param. */
  initialQuery?: string;
}

export function ExplorerClient({ initialBrands, loadError = false, initialQuery = '' }: ExplorerClientProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [selected, setSelected] = useState<BrandSummary | null>(null);

  const brands = initialBrands;
  const status: 'ready' | 'error' = loadError ? 'error' : 'ready';

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return brands.filter((brand) => {
      if (category !== 'all' && brand.category !== category) return false;
      if (!needle) return true;
      return (
        brand.name.toLowerCase().includes(needle) ||
        brand.slug.includes(needle) ||
        brand.domains.some((domain) => domain.includes(needle)) ||
        (brand.bankCode ?? '').includes(needle)
      );
    });
  }, [brands, query, category]);

  return (
    <div className="mt-8">
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by name, domain, or bank code…"
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-brand-500 focus:bg-white/[0.07]"
      />

      <div className="mt-4 flex flex-wrap gap-2">
        {FILTERS.map((filter) => {
          const active = filter === category;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setCategory(filter)}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
                active
                  ? 'border-brand-500 bg-brand-500 text-black'
                  : 'border-white/15 bg-white/5 text-white/60 hover:border-white/30 hover:text-white'
              }`}
            >
              {filter === 'all' ? 'All' : CATEGORY_LABELS[filter]}
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        {status === 'error' ? (
          <StateNote>
            Could not reach the API. Start it with <code className="font-mono">npm run dev:api</code>,
            then set <code className="font-mono">LOGOZA_API_KEY</code> in{' '}
            <code className="font-mono">frontend/web/.env.local</code> to a valid key (
            <code className="font-mono">npm run keys -- create --owner=&quot;you&quot;</code>).
          </StateNote>
        ) : null}

        {status === 'ready' && brands.length === 0 ? (
          <StateNote>
            No brands indexed yet. Seed some with{' '}
            <code className="font-mono">npm run index -- gtbank.com</code>.
          </StateNote>
        ) : null}

        {status === 'ready' && brands.length > 0 && filtered.length === 0 ? (
          <StateNote>No brands match your search.</StateNote>
        ) : null}

        {filtered.length > 0 ? (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((brand) => (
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
                  <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-white/60">
                    {CATEGORY_LABELS[brand.category]}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {selected ? <BrandDetail brand={selected} onClose={() => setSelected(null)} /> : null}
    </div>
  );
}

function StateNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-8 text-center text-sm text-white/50">
      {children}
    </p>
  );
}
