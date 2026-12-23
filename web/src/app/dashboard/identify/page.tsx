import type { Metadata } from 'next';
import { fetchBrandsSafe } from '@/lib/api';
import { IdentifyClient } from '@/components/IdentifyClient';

export const metadata: Metadata = { title: 'Identify a merchant — Logoza' };

export default async function IdentifyPage() {
  const { brands, loadError } = await fetchBrandsSafe();

  return <IdentifyClient brands={brands} loadError={loadError} />;
}
