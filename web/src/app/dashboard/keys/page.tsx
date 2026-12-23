import type { Metadata } from 'next';
import { KeysClient } from '@/components/KeysClient';

export const metadata: Metadata = { title: 'API keys — Logoza' };

export default function DashboardKeysPage() {
  return <KeysClient />;
}
