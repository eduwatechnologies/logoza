'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useAuth } from '@/lib/auth';

function initialsFromName(value: string): string {
  const parts = value.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return (parts[0] ?? '').slice(0, 2).toUpperCase();
  return `${(parts[0] ?? '')[0] ?? ''}${(parts[1] ?? '')[0] ?? ''}`.toUpperCase();
}

function Icon({ children, className = 'h-4 w-4' }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const SearchGlyph = (
  <Icon>
    <circle cx="11" cy="11" r="7" />
    <path d="m16.5 16.5 4 4" />
  </Icon>
);

/**
 * Chrome for the dashboard shell. Kept separate from the marketing SiteHeader so
 * the dashboard renders as a full-width app, not a page inside the landing site.
 */
export function DashboardHeader() {
  const { user, ready, logOut } = useAuth();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function onPointerDown(event: MouseEvent): void {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent): void {
      if (event.key === 'Escape') setMenuOpen(false);
    }
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  function handleSearch(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const q = query.trim();
    router.push(q ? `/dashboard/search?q=${encodeURIComponent(q)}` : '/dashboard/search');
  }

  function handleLogOut(): void {
    setMenuOpen(false);
    logOut();
    router.push('/');
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 sm:gap-5 sm:px-6">
        <Link
          href="/dashboard"
          className="flex shrink-0 items-center gap-2 text-base font-semibold text-white"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500 text-sm font-bold text-black">
            L
          </span>
          <span className="hidden sm:inline">Logoza</span>
        </Link>

        <span className="hidden rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-white/50 sm:inline">
          Free plan
        </span>

        <form onSubmit={handleSearch} className="relative ml-1 hidden min-w-0 flex-1 sm:block sm:max-w-md">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/35">
            {SearchGlyph}
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search brands by name, domain or bank code…"
            className="w-full rounded-lg border border-white/10 bg-white/5 py-2 pl-9 pr-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-brand-500 focus:bg-white/[0.07]"
          />
        </form>

        <div className="flex-1 sm:hidden" />

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/dashboard/search"
            aria-label="Search brands"
            className="grid h-9 w-9 place-items-center rounded-lg text-white/60 transition hover:bg-white/5 hover:text-white sm:hidden"
          >
            {SearchGlyph}
          </Link>

          <Link
            href="/#docs"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-white/60 transition hover:bg-white/5 hover:text-white md:inline"
          >
            Docs
          </Link>

          <button
            type="button"
            aria-label="Notifications"
            className="relative grid h-9 w-9 place-items-center rounded-lg text-white/60 transition hover:bg-white/5 hover:text-white"
          >
            <Icon>
              <path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6" />
              <path d="M10.5 19a2 2 0 0 0 3 0" />
            </Icon>
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-brand-500" />
          </button>

          <div className="relative" ref={menuRef}>
            {ready && user ? (
              <>
                <button
                  type="button"
                  onClick={() => setMenuOpen((open) => !open)}
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 py-1 pl-1 pr-2 transition hover:border-white/20 hover:bg-white/[0.07]"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-md bg-brand-500/15 text-xs font-semibold text-brand-300">
                    {initialsFromName(user.name || user.email)}
                  </span>
                  <span className="hidden max-w-[9rem] truncate text-sm text-white/70 lg:inline">
                    {user.name || user.email}
                  </span>
                  <Icon className="hidden h-3.5 w-3.5 text-white/40 lg:block">
                    <path d="m6 9 6 6 6-6" />
                  </Icon>
                </button>

                {menuOpen ? (
                  <div
                    role="menu"
                    className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a] shadow-xl shadow-black/50"
                  >
                    <div className="border-b border-white/10 px-4 py-3">
                      <p className="truncate text-sm font-medium text-white">{user.name}</p>
                      <p className="truncate text-xs text-white/50">{user.email}</p>
                    </div>
                    <div className="py-1">
                      <MenuItem href="/dashboard/settings" onSelect={() => setMenuOpen(false)}>
                        Settings
                      </MenuItem>
                      <MenuItem href="/dashboard/keys" onSelect={() => setMenuOpen(false)}>
                        API Keys
                      </MenuItem>
                      <MenuItem href="/dashboard/billing" onSelect={() => setMenuOpen(false)}>
                        Billing
                      </MenuItem>
                      <MenuItem href="/" onSelect={() => setMenuOpen(false)}>
                        View site
                      </MenuItem>
                    </div>
                    <div className="border-t border-white/10 py-1">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogOut}
                        className="block w-full px-4 py-2 text-left text-sm font-medium text-red-300 transition hover:bg-white/5"
                      >
                        Log out
                      </button>
                    </div>
                  </div>
                ) : null}
              </>
            ) : (
              <Link
                href="/login"
                className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-brand-400"
              >
                Log in
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

function MenuItem({
  href,
  onSelect,
  children,
}: {
  href: string;
  onSelect: () => void;
  children: ReactNode;
}) {
  return (
    <Link
      role="menuitem"
      href={href}
      onClick={onSelect}
      className="block px-4 py-2 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
    >
      {children}
    </Link>
  );
}
