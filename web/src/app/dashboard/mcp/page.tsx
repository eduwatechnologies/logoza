import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'MCP — Logoza' };

const CARD = 'rounded-2xl border border-white/10 bg-white/[0.03]';

const BENEFITS = [
  {
    title: 'Logos inside your AI tools',
    body: 'Expose Logoza as a Model Context Protocol server so assistants can fetch a brand logo while writing code, designing UIs, or building decks.',
  },
  {
    title: 'No manual lookups',
    body: 'Your agent resolves a brand by name, domain, or bank code and drops the correct logo URL straight into its output.',
  },
  {
    title: 'Your keys, your limits',
    body: 'Requests made through MCP count against the same API keys and monthly limits shown on your dashboard.',
  },
];

export default function McpPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-white">MCP</h1>
        <span className="rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-300">
          Coming soon
        </span>
      </div>
      <p className="max-w-2xl text-sm text-white/50">
        Connect Logoza to Model Context Protocol–compatible clients so your agents can look up logos
        as a tool.
      </p>

      <div className="grid gap-6 lg:grid-cols-3">
        {BENEFITS.map((benefit) => (
          <div key={benefit.title} className={`${CARD} p-6`}>
            <h2 className="text-base font-semibold text-white">{benefit.title}</h2>
            <p className="mt-2 text-sm text-white/50">{benefit.body}</p>
          </div>
        ))}
      </div>

      <div className={`${CARD} p-6`}>
        <h2 className="text-sm font-medium text-white/70">What you&rsquo;ll need</h2>
        <ul className="mt-3 space-y-2 text-sm text-white/50">
          <li>· An API key with available monthly requests.</li>
          <li>· An MCP client that supports streamable HTTP servers.</li>
          <li>· Nothing else — setup will be a single config entry.</li>
        </ul>
        <button
          type="button"
          disabled
          className="mt-5 cursor-not-allowed rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-white/40"
        >
          Notify me when it launches
        </button>
      </div>
    </div>
  );
}
