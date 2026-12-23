import type { Metadata } from 'next';
import { fetchBrandsSafe } from '@/lib/api';
import { ExplorerClient } from '@/components/ExplorerClient';

export const metadata: Metadata = { title: 'Search brands — Logoza' };

export default async function SearchBrandsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const [{ brands, loadError }, { q }] = await Promise.all([fetchBrandsSafe(), searchParams]);

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-white">Search brands</h1>
      <p className="mt-2 text-white/55">
        Search every brand we cover by name, domain, or bank code.
      </p>
      <ExplorerClient initialBrands={brands} loadError={loadError} initialQuery={q ?? ''} />
    </div>
  );
}
