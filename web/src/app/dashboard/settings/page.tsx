import type { Metadata } from 'next';
import { SettingsClient } from '@/components/SettingsClient';

export const metadata: Metadata = { title: 'Settings — Logoza' };

export default function DashboardSettingsPage() {
  return <SettingsClient />;
}
