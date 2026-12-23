import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Support — Logoza' };

const CARD = 'rounded-2xl border border-white/10 bg-white/[0.03]';

interface SupportItem {
  id: string;
  title: string;
  body: string;
  cta?: { label: string; href: string };
}

const ITEMS: SupportItem[] = [
  {
    id: 'contact',
    title: 'Contact us',
    body: 'Questions about keys, limits, or integrating Logoza? Reach out and we will get back to you.',
    cta: { label: 'Read the docs', href: '/#docs' },
  },
  {
    id: 'request-update',
    title: 'Request update',
    body: 'Missing a brand, or spotted an out-of-date logo? Tell us which brand and we will refresh the index.',
    cta: { label: 'Browse brands', href: '/dashboard/search' },
  },
  {
    id: 'feedback',
    title: 'Share feedback',
    body: 'Ideas for the API, dashboard, or docs are welcome — feedback shapes what we build next.',
  },
];

export default function SupportPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Support</h1>
        <p className="mt-1 text-sm text-white/50">
          Ways to reach the team and help improve Logoza.
        </p>
      </div>

      <div className="space-y-6">
        {ITEMS.map((item) => (
          <section key={item.id} id={item.id} className={`${CARD} scroll-mt-24 p-6`}>
            <h2 className="text-base font-semibold text-white">{item.title}</h2>
            <p className="mt-2 max-w-2xl text-sm text-white/50">{item.body}</p>
            {item.cta ? (
              <Link
                href={item.cta.href}
                className="mt-4 inline-block rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-brand-400"
              >
                {item.cta.label}
              </Link>
            ) : (
              <span className="mt-4 inline-block rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-white/40">
                Coming soon
              </span>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
