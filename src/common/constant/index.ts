export const DEBOUNCE_MS = 400;
export const STALE_TIME = {
  countries: 24 * 60 * 60 * 1000,
  banks: 24 * 60 * 60 * 1000,
  rates: 5 * 60 * 1000,
  fees: 60 * 1000,
  vouchers: 24 * 60 * 60 * 1000,
} as const;

export const GC_TIME = {
  countries: 24 * 60 * 60 * 1000,
  banks: 24 * 60 * 60 * 1000,
  rates: 30 * 60 * 1000,
  fees: 5 * 60 * 1000,
  vouchers: 24 * 60 * 60 * 1000,
} as const;

export const AMOUNT_LIMITS = {
  min: 100_000,
  max: 100_000_000,
} as const;

export const NOTE_MAX_LENGTH = 255;

export const STEPS = [
  { label: 'Calculate', route: '/calculator' },
  { label: 'Recipient', route: '/recipient' },
  { label: 'Review', route: '/review' },
  { label: 'Done', route: '/success' },
] as const;

export const TRANSFER_PURPOSES = [
  'Family Support',
  'Education',
  'Business',
  'Gift',
  'Medical',
  'Travel',
  'Other',
] as const;

export const DEFAULT_COUNTRY_CODE = 'SG';
export const BASE_CURRENCY = 'IDR';
