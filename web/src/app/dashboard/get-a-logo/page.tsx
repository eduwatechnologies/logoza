import type { Metadata } from 'next';
import { fetchBrandsSafe } from '@/lib/api';
import { LogoWorkbench } from '@/components/LogoWorkbench';

export const metadata: Metadata = { title: 'Get a logo — Logoza' };

export default async function GetALogoPage() {
  const { brands, loadError } = await fetchBrandsSafe();

  return (
    <LogoWorkbench
      brands={brands}
      loadError={loadError}
      heading="Get a logo"
      description="Enter a brand identifier and copy ready-to-paste embed code."
    />
  );
}
