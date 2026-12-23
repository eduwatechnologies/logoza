import type { Metadata } from 'next';
import { MetricsClient } from '@/components/MetricsClient';

export const metadata: Metadata = { title: 'Metrics — Logoza' };

export default function MetricsPage() {
  return <MetricsClient />;
}
