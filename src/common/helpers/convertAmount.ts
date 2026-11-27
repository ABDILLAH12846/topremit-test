import { BASE_CURRENCY } from '@/common/constant';

export function convertAmount(amount: number, rate: number, targetCurrency: string): number {
  if (!Number.isFinite(amount) || !Number.isFinite(rate) || rate <= 0) return 0;

  const result = amount * rate;
  const decimals = targetCurrency === BASE_CURRENCY ? 0 : 2;
  const factor = 10 ** decimals;

  return Math.round(result * factor) / factor;
}
