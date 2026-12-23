import type { Metadata } from 'next';
import { fetchBrandsSafe } from '@/lib/api';
import { LogoWorkbench } from '@/components/LogoWorkbench';

export const metadata: Metadata = { title: 'Playground — Logoza' };

export default async function PlaygroundPage() {
  const { brands, loadError } = await fetchBrandsSafe();

  return (
    <LogoWorkbench
      brands={brands}
      loadError={loadError}
      heading="Playground"
      description="Try the logo endpoint with any identifier and preview the result live."
    />
  );
}
