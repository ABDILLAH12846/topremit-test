export const ROUTES = {
  home: '/',
  calculator: '/calculator',
  recipient: '/recipient',
  review: '/review',
  success: '/success',
  history: '/history',
} as const;

export type TransferRoute = (typeof ROUTES)[keyof typeof ROUTES];
