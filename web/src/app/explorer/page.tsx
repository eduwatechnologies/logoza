import type { Metadata } from 'next';
import type { BrandSummary } from '@/lib/shared';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ExplorerClient } from '@/components/ExplorerClient';
import { fetchBrands } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Logo explorer — Logoza',
  description: 'Search every brand Logoza covers by name, domain, or bank code.',
};

export default async function ExplorerPage() {
  // Fetched on the server so the API key stays private; the client only filters.
  let brands: BrandSummary[] = [];
  let loadError = false;
  try {
    brands = await fetchBrands();
  } catch {
    loadError = true;
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight text-white">Logo explorer</h1>
        <p className="mt-2 text-white/55">
          Search every brand we cover by name, domain, or bank code.
        </p>
        <ExplorerClient initialBrands={brands} loadError={loadError} />
      </main>
      <SiteFooter />
    </>
  );
}
