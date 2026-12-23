import type { BrandCategory } from '@/lib/shared';

export interface CuratedBrand {
  slug: string;
  name: string;
}

/** Seed brands used for the landing-page preview strip. */
export const CURATED_BRANDS: CuratedBrand[] = [
  { slug: 'gtbank', name: 'GTBank' },
  { slug: 'accessbankplc', name: 'Access Bank' },
  { slug: 'zenithbank', name: 'Zenith Bank' },
  { slug: 'ubagroup', name: 'UBA' },
  { slug: 'firstbanknigeria', name: 'First Bank' },
  { slug: 'kuda', name: 'Kuda' },
  { slug: 'opayweb', name: 'OPay' },
  { slug: 'paystack', name: 'Paystack' },
  { slug: 'flutterwave', name: 'Flutterwave' },
  { slug: 'moniepoint', name: 'Moniepoint' },
  { slug: 'piggyvest', name: 'PiggyVest' },
  { slug: 'mtn', name: 'MTN' },
  { slug: 'airtel', name: 'Airtel' },
  { slug: 'dstv', name: 'DStv' },
  { slug: 'jumia', name: 'Jumia' },
];

export const CATEGORY_LABELS: Record<BrandCategory, string> = {
  bank: 'Banks',
  fintech: 'Fintech',
  telecom: 'Telecom',
  insurance: 'Insurance',
  ecommerce: 'E-commerce',
  government: 'Government',
  'ngx-listed': 'NGX-listed',
  other: 'Other',
};
