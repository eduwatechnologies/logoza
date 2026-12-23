'use client';

import { useMemo, useState } from 'react';
import type { BrandSummary } from '@/lib/shared';
import { publicLogoUrl } from '@/lib/api';
import { BrandLogo } from './BrandLogo';
import { CopyButton } from './CopyButton';

const CARD = 'rounded-2xl border border-white/10 bg-white/[0.03]';
const SIZES = [32, 64, 128, 256, 512];
const FORMATS = ['png', 'svg', 'webp'] as const;
type Format = (typeof FORMATS)[number];

interface LogoWorkbenchProps {
  brands: BrandSummary[];
  loadError?: boolean;
  heading: string;
  description: string;
}

export function LogoWorkbench({
  brands,
  loadError = false,
  heading,
  description,
}: LogoWorkbenchProps) {
  const [identifier, setIdentifier] = useState('gtbank');
  const [size, setSize] = useState(128);
  const [format, setFormat] = useState<Format>('png');

  const matches = useMemo(() => {
    const needle = identifier.trim().toLowerCase();
    if (!needle) return [];
    return brands
      .filter(
        (brand) =>
          brand.name.toLowerCase().includes(needle) ||
          brand.slug.includes(needle) ||
          brand.domains.some((domain) => domain.includes(needle))
      )
      .slice(0, 6);
  }, [brands, identifier]);

  const value = identifier.trim();
  const url = value ? publicLogoUrl(value, { size, format }) : '';
  const html = url
    ? `<img src="${url}" alt="${value} logo" width="${size}" height="${size}" />`
    : '';
  const markdown = url ? `![${value} logo](${url})` : '';

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">{heading}</h1>
        <p className="mt-1 text-sm text-white/50">{description}</p>
      </div>

      <div className={`${CARD} p-6`}>
        <label htmlFor="identifier" className="mb-1.5 block text-xs font-medium text-white/60">
          Domain, slug, or bank code
        </label>
        <input
          id="identifier"
          value={identifier}
          onChange={(event) => setIdentifier(event.target.value)}
          placeholder="e.g. gtbank.com, gtbank, 058"
          className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-white/30 outline-none transition focus:border-brand-500"
        />
        {matches.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {matches.map((brand) => (
              <button
                key={brand.slug}
                type="button"
                onClick={() => setIdentifier(brand.slug)}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pl-1 pr-3 text-xs text-white/70 transition hover:border-brand-500/40 hover:text-white"
              >
                <BrandLogo slug={brand.slug} name={brand.name} color={brand.color} size={20} />
                {brand.name}
              </button>
            ))}
          </div>
        ) : null}
        {loadError ? (
          <p className="mt-3 text-xs text-amber-300/80">
            Live brand suggestions are offline — you can still preview any identifier.
          </p>
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className={`${CARD} flex flex-col items-center justify-center gap-5 p-8`}>
          <div className="grid h-40 w-40 place-items-center rounded-2xl border border-white/10 bg-white/[0.04]">
            {value ? (
              <BrandLogo slug={value} name={value} size={96} />
            ) : (
              <span className="text-sm text-white/30">Enter an identifier</span>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {SIZES.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSize(option)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                  option === size
                    ? 'border-brand-500 bg-brand-500 text-black'
                    : 'border-white/15 bg-white/5 text-white/60 hover:text-white'
                }`}
              >
                {option}px
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {FORMATS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFormat(option)}
                className={`rounded-md border px-3 py-1 text-xs font-medium uppercase transition ${
                  option === format
                    ? 'border-brand-500/40 bg-brand-500/10 text-brand-300'
                    : 'border-white/15 text-white/50 hover:text-white'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <OutputRow label="Endpoint" value={url} />
          <OutputRow label="HTML" value={html} />
          <OutputRow label="Markdown" value={markdown} />
        </div>
      </div>
    </div>
  );
}

function OutputRow({ label, value }: { label: string; value: string }) {
  return (
    <div className={`${CARD} p-4`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wide text-white/40">{label}</span>
        <CopyButton
          value={value}
          className="border border-white/15 bg-white/5 text-white hover:bg-white/10"
        />
      </div>
      <pre className="mt-2 overflow-x-auto rounded-lg border border-white/10 bg-black/60 p-3 text-xs text-brand-300">
        <code>{value || '—'}</code>
      </pre>
    </div>
  );
}
