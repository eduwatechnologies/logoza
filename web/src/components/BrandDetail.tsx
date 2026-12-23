'use client';

import { useEffect } from 'react';
import type { BrandSummary } from '@/lib/shared';
import { publicLogoUrl } from '@/lib/api';
import { CATEGORY_LABELS } from '@/lib/curated';
import { BrandLogo } from './BrandLogo';
import { CopyButton } from './CopyButton';

interface BrandDetailProps {
  brand: BrandSummary;
  onClose: () => void;
}

export function BrandDetail({ brand, onClose }: BrandDetailProps) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent): void {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const url = publicLogoUrl(brand.slug, { size: 128 });
  const html = `<img src="${url}" alt="${brand.name} logo" width="128" height="128" />`;
  const react = `<img src="${url}" alt="${brand.name} logo" width={128} height={128} />`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close details"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <aside className="relative flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-white/10 bg-black shadow-2xl">
        <div className="flex items-start justify-between border-b border-white/10 p-6">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
              <BrandLogo slug={brand.slug} name={brand.name} color={brand.color} size={48} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">{brand.name}</h2>
              <p className="text-sm text-white/50">{brand.domains[0] ?? brand.slug}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-md p-1 text-white/40 transition hover:bg-white/10 hover:text-white"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
            </svg>
          </button>
        </div>

        <div className="space-y-6 p-6">
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-white/45">Category</dt>
              <dd className="mt-1 font-medium text-white">{CATEGORY_LABELS[brand.category]}</dd>
            </div>
            <div>
              <dt className="text-white/45">Brand colour</dt>
              <dd className="mt-1 flex items-center gap-2 font-medium text-white">
                <span
                  className="inline-block h-4 w-4 rounded-full border border-white/15"
                  style={{ background: brand.color ?? '#3f3f46' }}
                />
                {brand.color ?? '—'}
              </dd>
            </div>
            {brand.bankCode ? (
              <div>
                <dt className="text-white/45">Bank code</dt>
                <dd className="mt-1 font-medium text-white">{brand.bankCode}</dd>
              </div>
            ) : null}
            <div>
              <dt className="text-white/45">Slug</dt>
              <dd className="mt-1 font-medium text-white">{brand.slug}</dd>
            </div>
          </dl>

          <div className="space-y-4">
            <Snippet title="URL" value={url} />
            <Snippet title="HTML" value={html} />
            <Snippet title="React" value={react} />
          </div>
        </div>
      </aside>
    </div>
  );
}

function Snippet({ title, value }: { title: string; value: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-white/10">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-1.5">
        <span className="text-xs font-medium text-white/60">{title}</span>
        <CopyButton value={value} className="text-brand-400 hover:bg-white/10" />
      </div>
      <pre className="overflow-x-auto bg-black/60 p-3 text-xs leading-relaxed text-brand-200">
        <code>{value}</code>
      </pre>
    </div>
  );
}
