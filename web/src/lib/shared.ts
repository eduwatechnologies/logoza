/**
 * Brand types used by the web app.
 *
 * These mirror the shapes the Logoza API returns. The frontend is deployed
 * separately from the server, so it keeps its own copy instead of depending on
 * the server workspace's `@logoza/shared` package.
 */

export type BrandCategory =
  | 'bank'
  | 'fintech'
  | 'telecom'
  | 'insurance'
  | 'ecommerce'
  | 'government'
  | 'ngx-listed'
  | 'other';

export const BRAND_CATEGORIES: readonly BrandCategory[] = [
  'bank',
  'fintech',
  'telecom',
  'insurance',
  'ecommerce',
  'government',
  'ngx-listed',
  'other',
];

export type BrandStatus = 'active' | 'merged' | 'rebranded' | 'closed';

/** Compact brand shape used by listing/search endpoints (e.g. the logo explorer). */
export interface BrandSummary {
  slug: string;
  name: string;
  domains: string[];
  category: BrandCategory;
  color?: string;
  bankCode?: string;
  status: BrandStatus;
  hasLogo: boolean;
}

export interface BrandListResponse {
  data: BrandSummary[];
  total: number;
}
