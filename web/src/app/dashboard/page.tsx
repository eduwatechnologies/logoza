import type { Metadata } from 'next';
import { OverviewClient } from '@/components/OverviewClient';

export const metadata: Metadata = { title: 'Overview — Logoza' };

export default function DashboardOverviewPage() {
  return <OverviewClient />;
}
