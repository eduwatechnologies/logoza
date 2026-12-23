import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { RequireAuth } from '@/lib/auth';
import { DashboardHeader } from '@/components/DashboardHeader';
import { DashboardSidebar } from '@/components/DashboardSidebar';

export const metadata: Metadata = { title: 'Dashboard — Logoza' };

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth>
      <div className="flex min-h-screen flex-col bg-black">
        <DashboardHeader />
        <div className="flex flex-1 flex-col lg:flex-row">
          <DashboardSidebar />
          <main className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-10">{children}</main>
        </div>
      </div>
    </RequireAuth>
  );
}
