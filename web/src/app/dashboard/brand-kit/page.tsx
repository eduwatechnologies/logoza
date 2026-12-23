import type { Metadata } from 'next';
import { fetchBrandsSafe } from '@/lib/api';
import { BrandKitClient } from '@/components/BrandKitClient';

export const metadata: Metadata = { title: 'Brand kit — Logoza' };

export default async function BrandKitPage() {
  const { brands, loadError } = await fetchBrandsSafe();

  return <BrandKitClient brands={brands} loadError={loadError} />;
}
