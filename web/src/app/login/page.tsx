import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { AuthForm } from '@/components/AuthForm';

export const metadata: Metadata = { title: 'Log in — Logoza' };

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-md flex-col justify-center px-4 py-16 sm:py-24">
        <AuthForm mode="login" />
      </main>
      <SiteFooter />
    </>
  );
}
