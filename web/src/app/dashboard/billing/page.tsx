import type { Metadata } from 'next';
import { BillingClient } from '@/components/BillingClient';

export const metadata: Metadata = { title: 'Billing — Logoza' };

export default function DashboardBillingPage() {
  return <BillingClient />;
}
