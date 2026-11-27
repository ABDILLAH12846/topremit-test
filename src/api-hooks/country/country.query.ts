import { BASE_CURRENCY, GC_TIME, STALE_TIME } from '@/common/constant';
import { countryKeys } from '@/api-hooks/transaction/transaction.keys';
import { fetchJson } from '@/common/utils/http';
import { useQuery } from '@tanstack/react-query';
import { parseCountries } from './country.model';

const COUNTRIES_URL =
  process.env.NEXT_PUBLIC_COUNTRIES_API_URL ??
  'https://countriesnow.space/api/v0.1/countries/currency';

export function useCountries(supportedCurrencies: ReadonlySet<string>) {
  return useQuery({
    queryKey: countryKeys.list(),
    queryFn: () => fetchJson(COUNTRIES_URL),
    select: (data) => parseCountries(data, supportedCurrencies, BASE_CURRENCY),
    enabled: supportedCurrencies.size > 0,
    staleTime: STALE_TIME.countries,
    gcTime: GC_TIME.countries,
  });
}
