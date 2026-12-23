'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';

export function SiteHeader() {
  const { user, ready, logOut } = useAuth();
  const router = useRouter();

  function handleLogOut(): void {
    logOut();
    router.push('/');
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 text-base font-semibold text-white">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500 text-sm font-bold text-black">
              L
            </span>
            Logoza
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-white/60 sm:flex">
            <Link href="/explorer" className="transition hover:text-white">
              Explorer
            </Link>
            <Link href="/#docs" className="transition hover:text-white">
              Docs
            </Link>
            {user && (
              <Link href="/dashboard" className="transition hover:text-white">
                Dashboard
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {ready && user ? (
            <>
              <span className="hidden text-sm text-white/50 sm:inline">{user.email}</span>
              <button
                type="button"
                onClick={handleLogOut}
                className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/5"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-white/70 transition hover:text-white"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-brand-400"
              >
                Get API key
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
