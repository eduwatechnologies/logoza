'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';

const CARD = 'rounded-2xl border border-white/10 bg-white/[0.03]';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function SettingsClient() {
  const { user, logOut } = useAuth();
  const router = useRouter();

  function handleLogOut(): void {
    logOut();
    router.push('/');
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Settings</h1>
        <p className="mt-1 text-sm text-white/50">Manage your account details.</p>
      </div>

      <div className={`${CARD} p-6`}>
        <h2 className="text-base font-semibold text-white">Account</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-white/40">Name</dt>
            <dd className="mt-1 text-sm text-white">{user?.name ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-white/40">Email</dt>
            <dd className="mt-1 text-sm text-white">{user?.email ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-white/40">
              Member since
            </dt>
            <dd className="mt-1 text-sm text-white">
              {user ? formatDate(user.createdAt) : '—'}
            </dd>
          </div>
        </dl>
        <p className="mt-5 border-t border-white/10 pt-4 text-xs text-white/30">
          Demo mode — account details are stored in this browser only.
        </p>
      </div>

      <div className="rounded-2xl border border-red-500/20 bg-red-500/[0.04] p-6">
        <h2 className="text-base font-semibold text-white">Session</h2>
        <p className="mt-1 text-sm text-white/50">
          Sign out of Logoza on this device. You can log back in any time.
        </p>
        <button
          type="button"
          onClick={handleLogOut}
          className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/20"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
