import type { BrandListResponse, BrandSummary } from '@/lib/shared';

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000';

/** Base used in copy-paste snippets. Points at the public logo domain in production. */
export const PUBLIC_BASE_URL = process.env.NEXT_PUBLIC_LOGO_BASE_URL ?? API_BASE_URL;

interface LogoOptions {
  size?: number;
  format?: 'svg' | 'png' | 'webp';
}

function buildLogoUrl(base: string, slug: string, opts: LogoOptions): string {
  const params = new URLSearchParams();
  if (opts.size) params.set('size', String(opts.size));
  if (opts.format) params.set('format', opts.format);
  const query = params.toString();
  return `${base}/v1/logo/${encodeURIComponent(slug)}${query ? `?${query}` : ''}`;
}

export function logoUrl(slug: string, opts: LogoOptions = {}): string {
  return buildLogoUrl(API_BASE_URL, slug, opts);
}

export function publicLogoUrl(slug: string, opts: LogoOptions = {}): string {
  return buildLogoUrl(PUBLIC_BASE_URL, slug, opts);
}

export async function fetchBrands(): Promise<BrandSummary[]> {
  // Data endpoints are key-protected. This runs on the server only, where the
  // key stays private — the browser never sees it (publishable keys are V2).
  const headers: Record<string, string> = {};
  if (process.env.LOGOZA_API_KEY) headers['x-api-key'] = process.env.LOGOZA_API_KEY;

  const response = await fetch(`${API_BASE_URL}/v1/brands`, { cache: 'no-store', headers });
  if (!response.ok) {
    throw new Error(`Failed to load brands (${response.status})`);
  }
  const body = (await response.json()) as BrandListResponse;
  return body.data;
}

/** Fetch brands without throwing, so pages can render an offline state instead. */
export async function fetchBrandsSafe(): Promise<{ brands: BrandSummary[]; loadError: boolean }> {
  try {
    return { brands: await fetchBrands(), loadError: false };
  } catch {
    return { brands: [], loadError: true };
  }
}
