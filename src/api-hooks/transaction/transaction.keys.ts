import type { FeeParams } from '@/api-hooks/fee/fee.model';

export const transactionKeys = {
  all: ['transactions'] as const,
  list: () => [...transactionKeys.all, 'list'] as const,
  details: () => [...transactionKeys.all, 'detail'] as const,
  detail: (id: string) => [...transactionKeys.details(), id] as const,
};

export const countryKeys = {
  all: ['countries'] as const,
  list: () => [...countryKeys.all, 'list'] as const,
};

export const rateKeys = {
  all: ['rates'] as const,
  latest: (base: string) => [...rateKeys.all, base] as const,
};

export const feeKeys = {
  all: ['fees'] as const,
  quote: ({ amount, service, speed }: FeeParams) =>
    [...feeKeys.all, { amount, service, speed }] as const,
};

export const bankKeys = {
  all: ['banks'] as const,
  list: () => [...bankKeys.all, 'list'] as const,
};

export const voucherKeys = {
  all: ['vouchers'] as const,
  list: () => [...voucherKeys.all, 'list'] as const,
};
