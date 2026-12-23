'use client';

import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { FREE_MONTHLY_LIMIT, loadKeys, totalRequests, type ApiKeyRecord } from '@/lib/apiKeys';
import { CopyButton } from './CopyButton';

const CARD = 'rounded-2xl border border-white/10 bg-white/[0.03]';

export function OverviewClient() {
  const { user } = useAuth();
  const [keys, setKeys] = useState<ApiKeyRecord[]>([]);

  useEffect(() => {
    setKeys(loadKeys());
  }, []);

  const used = useMemo(() => totalRequests(keys), [keys]);
  const percent = Math.min(100, Math.round((used / FREE_MONTHLY_LIMIT) * 100));
  const activeKeys = keys.filter((key) => !key.revoked);
  const firstName = user?.name?.split(' ')[0];
  const snippet = `curl "http://localhost:4000/v1/brands?token=${
    activeKeys[0] ? `${activeKeys[0].prefix}…` : 'YOUR_KEY'
  }"`;

  const stats = [
    { label: 'Active keys', value: activeKeys.length.toLocaleString('en-GB') },
    { label: 'Requests this month', value: used.toLocaleString('en-GB') },
    { label: 'Plan', value: 'Free' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          {firstName ? `Welcome back, ${firstName}` : 'Overview'}
        </h1>
        <p className="mt-1 text-sm text-white/50">
          Here&rsquo;s how your Logoza usage looks this month.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className={`${CARD} p-6 lg:col-span-2`}>
          <div className="flex items-baseline justify-between">
            <h2 className="text-sm font-medium text-white/70">Requests this month</h2>
            <span className="text-xs text-white/40">Resets monthly</span>
          </div>
          <p className="mt-3 text-3xl font-bold text-white">
            {used.toLocaleString('en-GB')}
            <span className="ml-2 text-base font-normal text-white/40">
              / {FREE_MONTHLY_LIMIT.toLocaleString('en-GB')}
            </span>
          </p>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-brand-500 transition-[width]"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-white/40">
            {percent}% of the free tier used. Upgrade for higher limits coming soon.
          </p>
        </div>

        <div className={`${CARD} p-6`}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-white/70">Quickstart</h2>
            <CopyButton value={snippet} className="border border-white/15 bg-white/5 text-white hover:bg-white/10" />
          </div>
          <p className="mt-2 text-xs text-white/40">
            Pass your key with the <code className="text-white/60">?token=</code> query param.
          </p>
          <pre className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-black/60 p-3 text-xs text-brand-300">
            <code>{snippet}</code>
          </pre>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className={`${CARD} p-6`}>
            <p className="text-xs font-medium uppercase tracking-wide text-white/40">{stat.label}</p>
            <p className="mt-2 text-2xl font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
