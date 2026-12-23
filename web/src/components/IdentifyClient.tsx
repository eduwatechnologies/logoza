'use client';

import { useMemo, useState } from 'react';
import type { BrandSummary } from '@/lib/shared';
import { publicLogoUrl } from '@/lib/api';
import { CATEGORY_LABELS } from '@/lib/curated';
import { BrandLogo } from './BrandLogo';
import { CopyButton } from './CopyButton';

const CARD = 'rounded-2xl border border-white/10 bg-white/[0.03]';

interface IdentifyClientProps {
  brands: BrandSummary[];
  loadError?: boolean;
}

export function IdentifyClient({ brands, loadError = false }: IdentifyClientProps) {
  const [text, setText] = useState('');

  const matches = useMemo(() => {
    const haystack = text.trim().toLowerCase();
    if (!haystack) return [];
    return brands
      .filter(
        (brand) =>
          haystack.includes(brand.name.toLowerCase()) ||
          haystack.includes(brand.slug) ||
          brand.domains.some((domain) => {
            const bare = domain.replace(/^www\./, '').toLowerCase();
            return bare.length > 0 && haystack.includes(bare);
          })
      )
      .slice(0, 8);
  }, [brands, text]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Identify a merchant</h1>
        <p className="mt-1 text-sm text-white/50">
          Paste a transaction description, statement line, or URL and we&rsquo;ll match the brand.
        </p>
      </div>

      <div className={`${CARD} p-6`}>
        <label htmlFor="merchant-text" className="mb-1.5 block text-xs font-medium text-white/60">
          Transaction text or URL
        </label>
        <textarea
          id="merchant-text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={3}
          placeholder="e.g. POS PURCHASE GTBANK 12/05 or https://kuda.com/checkout"
          className="w-full resize-y rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-brand-500"
        />
        {loadError ? (
          <p className="mt-3 text-xs text-amber-300/80">
            The brand index is offline, so matching is limited.
          </p>
        ) : null}
      </div>

      {text.trim() ? (
        matches.length > 0 ? (
          <div className="space-y-4">
            <h2 className="text-sm font-medium text-white/70">
              {matches.length} {matches.length === 1 ? 'match' : 'matches'}
            </h2>
            <ul className="space-y-3">
              {matches.map((brand) => (
                <li
                  key={brand.slug}
                  className={`${CARD} flex flex-wrap items-center justify-between gap-4 p-4`}
                >
                  <div className="flex items-center gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-lg border border-white/10 bg-white/[0.04]">
                      <BrandLogo slug={brand.slug} name={brand.name} color={brand.color} size={32} />
                    </div>
                    <div>
                      <p className="font-medium text-white">{brand.name}</p>
                      <p className="text-xs text-white/50">
                        {CATEGORY_LABELS[brand.category]} · {brand.domains[0] ?? brand.slug}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <CopyButton
                      value={publicLogoUrl(brand.slug, { size: 128 })}
                      label="Copy logo URL"
                      className="border border-white/15 bg-white/5 text-white hover:bg-white/10"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-8 text-center text-sm text-white/50">
            No brand matched that text yet.
          </p>
        )
      ) : null}
    </div>
  );
}
