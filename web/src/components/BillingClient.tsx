'use client';

import { useEffect, useMemo, useState } from 'react';
import { FREE_MONTHLY_LIMIT, loadKeys, totalRequests, type ApiKeyRecord } from '@/lib/apiKeys';

const CARD = 'rounded-2xl border border-white/10 bg-white/[0.03]';

interface Plan {
  name: string;
  price: string;
  cadence: string;
  limit: string;
  features: string[];
  current?: boolean;
}

const PLANS: Plan[] = [
  {
    name: 'Free',
    price: '£0',
    cadence: 'forever',
    limit: '10,000 requests / month',
    current: true,
    features: ['All logos & brand metadata', 'PNG and SVG formats', 'Community support'],
  },
  {
    name: 'Pro',
    price: '£29',
    cadence: 'per month',
    limit: '500,000 requests / month',
    features: ['Everything in Free', 'Custom fallback logos', 'Email support', 'Usage analytics'],
  },
  {
    name: 'Scale',
    price: '£99',
    cadence: 'per month',
    limit: 'Unlimited requests',
    features: ['Everything in Pro', 'SLA & priority support', 'Custom domains', 'Dedicated onboarding'],
  },
];

export function BillingClient() {
  const [keys, setKeys] = useState<ApiKeyRecord[]>([]);

  useEffect(() => {
    setKeys(loadKeys());
  }, []);

  const used = useMemo(() => totalRequests(keys), [keys]);
  const percent = Math.min(100, Math.round((used / FREE_MONTHLY_LIMIT) * 100));
  const remaining = Math.max(0, FREE_MONTHLY_LIMIT - used);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Billing</h1>
        <p className="mt-1 text-sm text-white/50">Manage your plan and monitor usage.</p>
      </div>

      <div className={`${CARD} p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-medium text-white/70">Current plan</h2>
            <p className="mt-1 text-xl font-bold text-white">Free</p>
          </div>
          <span className="rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-300">
            Active
          </span>
        </div>

        <div className="mt-5">
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-white/70">
              {used.toLocaleString('en-GB')} / {FREE_MONTHLY_LIMIT.toLocaleString('en-GB')} requests
            </span>
            <span className="text-white/40">{remaining.toLocaleString('en-GB')} left</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-brand-500 transition-[width]"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-white/40">Usage resets on the first of each month.</p>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-medium text-white/70">Plans</h2>
        <div className="mt-4 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-2xl border p-6 ${
                plan.current ? 'border-brand-500/40 bg-brand-500/[0.06]' : 'border-white/10 bg-white/[0.03]'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-white">{plan.name}</h3>
                {plan.current && (
                  <span className="rounded-full border border-brand-500/30 bg-brand-500/10 px-2.5 py-0.5 text-[11px] font-medium text-brand-300">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-3">
                <span className="text-2xl font-bold text-white">{plan.price}</span>
                <span className="ml-1 text-sm text-white/40">{plan.cadence}</span>
              </p>
              <p className="mt-1 text-xs text-white/50">{plan.limit}</p>
              <ul className="mt-5 flex-1 space-y-2 text-sm text-white/60">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <svg
                      viewBox="0 0 20 20"
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-400"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                disabled
                className={`mt-6 w-full rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  plan.current
                    ? 'cursor-default border border-white/15 text-white/50'
                    : 'cursor-not-allowed border border-white/15 text-white/40'
                }`}
              >
                {plan.current ? 'Current plan' : 'Coming soon'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
