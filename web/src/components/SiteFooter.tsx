import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-white/50 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 font-semibold text-white">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-brand-500 text-xs font-bold text-black">
              L
            </span>
            Logoza
          </div>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/explorer" className="transition hover:text-white">
              Explorer
            </Link>
            <Link href="/#docs" className="transition hover:text-white">
              Docs
            </Link>
            <Link href="/login" className="transition hover:text-white">
              Log in
            </Link>
            <Link href="/signup" className="transition hover:text-white">
              Get API key
            </Link>
          </nav>
        </div>
        <p className="max-w-2xl border-t border-white/10 pt-4 text-xs text-white/40">
          Logos are trademarks of their owners and are provided for identification purposes only.
        </p>
      </div>
    </footer>
  );
}
