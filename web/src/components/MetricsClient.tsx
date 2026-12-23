'use client';

import { useEffect, useMemo, useState } from 'react';
import { FREE_MONTHLY_LIMIT, loadKeys, totalRequests, type ApiKeyRecord } from '@/lib/apiKeys';

const CARD = 'rounded-2xl border border-white/10 bg-white/[0.03]';

export function MetricsClient() {
  const [keys, setKeys] = useState<ApiKeyRecord[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setKeys(loadKeys());
    setLoaded(true);
  }, []);

  const used = useMemo(() => totalRequests(keys), [keys]);
  const percent = Math.min(100, Math.round((used / FREE_MONTHLY_LIMIT) * 100));
  const activeCount = keys.filter((key) => !key.revoked).length;
  const maxRequests = Math.max(1, ...keys.map((key) => key.requests));

  const stats = [
    { label: 'Requests this month', value: used.toLocaleString('en-GB') },
    { label: 'Active keys', value: activeCount.toLocaleString('en-GB') },
    { label: 'Monthly limit', value: FREE_MONTHLY_LIMIT.toLocaleString('en-GB') },
    { label: 'Used', value: `${percent}%` },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Metrics</h1>
        <p className="mt-1 text-sm text-white/50">Usage across your API keys this month.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className={`${CARD} p-6`}>
            <p className="text-xs font-medium uppercase tracking-wide text-white/40">{stat.label}</p>
            <p className="mt-2 text-2xl font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className={`${CARD} p-6`}>
        <h2 className="text-sm font-medium text-white/70">Requests by key</h2>
        {loaded && keys.length === 0 ? (
          <p className="mt-4 text-sm text-white/40">No keys yet.</p>
        ) : (
          <ul className="mt-4 space-y-4">
            {keys.map((key) => (
              <li key={key.id}>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="flex items-center gap-2 text-white/70">
                    {key.label}
                    {key.revoked ? (
                      <span className="rounded bg-red-500/15 px-1.5 py-0.5 text-[11px] font-medium text-red-300">
                        Revoked
                      </span>
                    ) : null}
                  </span>
                  <span className="text-white/40">{key.requests.toLocaleString('en-GB')}</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full ${key.revoked ? 'bg-white/20' : 'bg-brand-500'}`}
                    style={{ width: `${Math.round((key.requests / maxRequests) * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
