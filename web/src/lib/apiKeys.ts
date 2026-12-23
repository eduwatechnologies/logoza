/**
 * Mock API-key store for the dashboard.
 *
 * Keys, labels and usage are held in localStorage. A real implementation would
 * call the server's `/v1/keys` endpoints, which store only a hash of each key
 * and count requests per month.
 */

export const FREE_MONTHLY_LIMIT = 10_000;

const KEYS_KEY = 'logoza.keys';

export interface ApiKeyRecord {
  id: string;
  label: string;
  prefix: string;
  createdAt: string;
  lastUsedAt: string | null;
  revoked: boolean;
  requests: number;
}

function randomHex(bytes: number): string {
  const values = new Uint8Array(bytes);
  crypto.getRandomValues(values);
  return Array.from(values, (value) => value.toString(16).padStart(2, '0')).join('');
}

function seedKeys(): ApiKeyRecord[] {
  const now = Date.now();
  return [
    {
      id: 'seed-default',
      label: 'Default',
      prefix: 'sk_live_4f9a2c',
      createdAt: new Date(now - 1000 * 60 * 60 * 24 * 21).toISOString(),
      lastUsedAt: new Date(now - 1000 * 60 * 42).toISOString(),
      revoked: false,
      requests: 1284,
    },
  ];
}

function persist(keys: ApiKeyRecord[]): void {
  window.localStorage.setItem(KEYS_KEY, JSON.stringify(keys));
}

export function loadKeys(): ApiKeyRecord[] {
  try {
    const raw = window.localStorage.getItem(KEYS_KEY);
    if (raw) return JSON.parse(raw) as ApiKeyRecord[];
  } catch {
    // fall through to seeding
  }
  const seeded = seedKeys();
  persist(seeded);
  return seeded;
}

export function saveKeys(keys: ApiKeyRecord[]): void {
  persist(keys);
}

/** Returns the new record plus the one-time plaintext key to show the user. */
export function createKey(label: string): { record: ApiKeyRecord; plaintext: string } {
  const plaintext = `sk_live_${randomHex(16)}`;
  const record: ApiKeyRecord = {
    id: randomHex(6),
    label: label.trim() || 'Untitled key',
    prefix: plaintext.slice(0, 12),
    createdAt: new Date().toISOString(),
    lastUsedAt: null,
    revoked: false,
    requests: 0,
  };
  return { record, plaintext };
}

export function totalRequests(keys: ApiKeyRecord[]): number {
  return keys.reduce((sum, key) => sum + key.requests, 0);
}
