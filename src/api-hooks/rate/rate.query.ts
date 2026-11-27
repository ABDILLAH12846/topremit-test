import { BASE_CURRENCY, GC_TIME, STALE_TIME } from '@/common/constant';
import { rateKeys } from '@/api-hooks/transaction/transaction.keys';
import { fetchJson } from '@/common/utils/http';
import { useQuery } from '@tanstack/react-query';
import { parseRates } from './rate.model';

const RATES_URL = process.env.NEXT_PUBLIC_RATES_API_URL ?? 'https://open.er-api.com/v6/latest';

export function useExchangeRates() {
  return useQuery({
    queryKey: rateKeys.latest(BASE_CURRENCY),
    queryFn: () => fetchJson(`${RATES_URL}/${BASE_CURRENCY}`),
    select: parseRates,
    staleTime: STALE_TIME.rates,
    gcTime: GC_TIME.rates,
  });
}

export function useExchangeRate(currency: string | null) {
  const query = useExchangeRates();
  const rate = currency ? (query.data?.[currency] ?? null) : null;
  return { ...query, rate };
}
