'use client';

import { useEffect, useState } from 'react';
import { CopyButton } from './CopyButton';
import { createKey, loadKeys, saveKeys, type ApiKeyRecord } from '@/lib/apiKeys';

const CARD = 'rounded-2xl border border-white/10 bg-white/[0.03]';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatRelative(iso: string | null): string {
  if (!iso) return 'Never';
  const minutes = Math.round((Date.now() - new Date(iso).getTime()) / 60_000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}

export function KeysClient() {
  const [keys, setKeys] = useState<ApiKeyRecord[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [freshKey, setFreshKey] = useState<string | null>(null);

  useEffect(() => {
    setKeys(loadKeys());
    setLoaded(true);
  }, []);

  function persist(next: ApiKeyRecord[]): void {
    setKeys(next);
    saveKeys(next);
  }

  function handleCreate(): void {
    const { record, plaintext } = createKey(newLabel);
    persist([record, ...keys]);
    setFreshKey(plaintext);
    setNewLabel('');
    setCreating(false);
  }

  function handleRevoke(id: string): void {
    persist(keys.map((key) => (key.id === id ? { ...key, revoked: true } : key)));
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">API keys</h1>
        <p className="mt-1 text-sm text-white/50">
          Create and revoke keys. Each key is shown once at creation.
        </p>
      </div>

      <div className={`${CARD} overflow-hidden`}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
          <div>
            <h2 className="text-base font-semibold text-white">Your keys</h2>
            <p className="text-xs text-white/40">Revoke any key at any time.</p>
          </div>
          {!creating && (
            <button
              type="button"
              onClick={() => setCreating(true)}
              className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-brand-400"
            >
              Create key
            </button>
          )}
        </div>

        {freshKey && (
          <div className="border-b border-brand-500/30 bg-brand-500/10 px-6 py-4">
            <p className="text-sm font-medium text-brand-200">
              Copy your new key now — you will not see it again.
            </p>
            <div className="mt-2 flex items-center gap-3">
              <code className="flex-1 overflow-x-auto rounded-lg border border-white/10 bg-black/60 px-3 py-2 font-mono text-sm text-white">
                {freshKey}
              </code>
              <CopyButton
                value={freshKey}
                label="Copy"
                className="border border-white/15 bg-white/5 text-white hover:bg-white/10"
              />
              <button
                type="button"
                onClick={() => setFreshKey(null)}
                className="rounded-md px-2 py-1 text-xs font-medium text-white/50 transition hover:text-white"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {creating && (
          <div className="flex flex-wrap items-end gap-3 border-b border-white/10 bg-white/[0.02] px-6 py-4">
            <div className="min-w-[12rem] flex-1">
              <label htmlFor="key-label" className="mb-1.5 block text-xs font-medium text-white/60">
                Key label
              </label>
              <input
                id="key-label"
                type="text"
                value={newLabel}
                onChange={(event) => setNewLabel(event.target.value)}
                placeholder="Production server"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/30 outline-none transition focus:border-brand-500"
              />
            </div>
            <button
              type="button"
              onClick={handleCreate}
              className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-brand-400"
            >
              Generate
            </button>
            <button
              type="button"
              onClick={() => {
                setCreating(false);
                setNewLabel('');
              }}
              className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white/70 transition hover:bg-white/5"
            >
              Cancel
            </button>
          </div>
        )}

        {loaded && keys.length === 0 ? (
          <p className="px-6 py-10 text-center text-sm text-white/40">
            No keys yet. Create one to start making requests.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.02] text-xs uppercase tracking-wide text-white/40">
                <tr>
                  <th className="px-6 py-3 font-medium">Label</th>
                  <th className="px-6 py-3 font-medium">Key</th>
                  <th className="hidden px-6 py-3 font-medium sm:table-cell">Created</th>
                  <th className="hidden px-6 py-3 font-medium sm:table-cell">Last used</th>
                  <th className="px-6 py-3 text-right font-medium">Requests</th>
                  <th className="px-6 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {keys.map((key) => (
                  <tr key={key.id} className="text-white/70">
                    <td className="px-6 py-3.5">
                      <span className="font-medium text-white">{key.label}</span>
                      {key.revoked && (
                        <span className="ml-2 rounded bg-red-500/15 px-1.5 py-0.5 text-[11px] font-medium text-red-300">
                          Revoked
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-3.5 font-mono text-white/50">{key.prefix}…</td>
                    <td className="hidden px-6 py-3.5 sm:table-cell">{formatDate(key.createdAt)}</td>
                    <td className="hidden px-6 py-3.5 sm:table-cell">
                      {formatRelative(key.lastUsedAt)}
                    </td>
                    <td className="px-6 py-3.5 text-right">{key.requests.toLocaleString('en-GB')}</td>
                    <td className="px-6 py-3.5 text-right">
                      {key.revoked ? (
                        <span className="text-xs text-white/25">—</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleRevoke(key.id)}
                          className="rounded-md border border-white/15 px-3 py-1 text-xs font-medium text-white/70 transition hover:border-red-500/40 hover:text-red-300"
                        >
                          Revoke
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
