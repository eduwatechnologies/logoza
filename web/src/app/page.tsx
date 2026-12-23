import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { LogoStrip } from '@/components/LogoStrip';
import { CopyButton } from '@/components/CopyButton';

const CODE_EXAMPLE = '<img src="https://img.logoza.com/v1/logo/gtbank.com?size=64" alt="GTBank" />';

const FEATURES = [
  {
    title: 'One URL for everything',
    body: 'Domain, slug, or CBN bank code — the same endpoint resolves them all to a logo you can embed straight away.',
  },
  {
    title: 'Nigeria & Africa first',
    body: 'Banks, fintechs, telecoms, insurers and NGX-listed companies are covered from day one, not bolted on later.',
  },
  {
    title: 'Fits any stack',
    body: 'A plain image URL works in HTML, React, Vue, Flutter or a spreadsheet. No SDK required to get started.',
  },
];

const ENDPOINTS = [
  {
    method: 'GET',
    path: '/v1/logo/:identifier',
    description: 'Logo image. Identifier is a domain, slug, or bank code.',
  },
  {
    method: 'GET',
    path: '/v1/brands',
    description: 'List and search brands. Filter with ?q= and ?category=.',
  },
];

const PARAMS = [
  { name: 'format', values: 'svg · png · webp', note: 'Defaults to png.' },
  { name: 'size', values: '32 · 64 · 128 · 256', note: 'Defaults to 128.' },
  { name: 'fallback', values: 'true · false', note: 'Set false to get a 404 instead of an initials avatar.' },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.18),transparent_65%)]"
          />
          <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-300">
                Nigeria &amp; Africa first
              </span>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
                Every logo, <span className="text-brand-400">one URL.</span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg text-white/60">
                Look up any company logo by domain, name, or bank code and drop it straight into an
                image tag.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/signup"
                  className="w-full rounded-lg bg-brand-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-brand-400 sm:w-auto"
                >
                  Get free API key
                </Link>
                <Link
                  href="/explorer"
                  className="w-full rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5 sm:w-auto"
                >
                  Browse the explorer
                </Link>
              </div>
            </div>

            <div className="mx-auto mt-12 max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-black/70 shadow-2xl shadow-brand-500/5">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
                <span className="text-xs font-medium text-white/40">index.html</span>
                <CopyButton
                  value={CODE_EXAMPLE}
                  className="text-white/40 hover:bg-white/10 hover:text-white"
                />
              </div>
              <pre className="overflow-x-auto p-4 text-sm leading-relaxed text-brand-300">
                <code>{CODE_EXAMPLE}</code>
              </pre>
            </div>
          </div>
        </section>

        <LogoStrip />

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-3">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-brand-500/40 hover:bg-white/[0.05]"
              >
                <h2 className="text-base font-semibold text-white">{feature.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{feature.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="docs" className="scroll-mt-16 border-t border-white/10 bg-white/[0.02] py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-2xl font-bold tracking-tight text-white">Quickstart</h2>
            <p className="mt-2 max-w-2xl text-white/55">
              Get a key, drop the URL into your markup, done. Here is the whole surface area today.
            </p>

            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <div className="space-y-4">
                {ENDPOINTS.map((endpoint) => (
                  <div
                    key={endpoint.path}
                    className="rounded-xl border border-white/10 bg-black/40 p-4"
                  >
                    <div className="flex items-center gap-2 font-mono text-sm">
                      <span className="rounded bg-brand-500/15 px-1.5 py-0.5 text-xs font-semibold text-brand-300">
                        {endpoint.method}
                      </span>
                      <span className="text-white">{endpoint.path}</span>
                    </div>
                    <p className="mt-2 text-sm text-white/55">{endpoint.description}</p>
                  </div>
                ))}
              </div>

              <div className="overflow-hidden rounded-xl border border-white/10 bg-black/40">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/[0.03] text-xs uppercase tracking-wide text-white/40">
                    <tr>
                      <th className="px-4 py-2 font-medium">Param</th>
                      <th className="px-4 py-2 font-medium">Values</th>
                      <th className="px-4 py-2 font-medium">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {PARAMS.map((param) => (
                      <tr key={param.name}>
                        <td className="px-4 py-3 font-mono text-white">{param.name}</td>
                        <td className="px-4 py-3 text-white/55">{param.values}</td>
                        <td className="px-4 py-3 text-white/55">{param.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
          <div className="rounded-3xl border border-brand-500/25 bg-gradient-to-br from-brand-500/15 via-black to-black p-10 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Start with the free tier
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-white/60">
              10,000 requests a month, no credit card. Create a key, open the dashboard, and ship.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/signup"
                className="w-full rounded-lg bg-brand-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-brand-400 sm:w-auto"
              >
                Get free API key
              </Link>
              <Link
                href="/explorer"
                className="w-full rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5 sm:w-auto"
              >
                Browse the explorer
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
