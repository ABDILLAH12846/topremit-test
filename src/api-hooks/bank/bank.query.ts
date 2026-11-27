import { bankKeys } from '@/api-hooks/transaction/transaction.keys';
import { GC_TIME, STALE_TIME } from '@/common/constant';
import { fetchJson } from '@/common/utils/http';
import { useQuery } from '@tanstack/react-query';
import { parseBanks } from './bank.model';

export function useBanks() {
  return useQuery({
    queryKey: bankKeys.list(),
    queryFn: async () => parseBanks(await fetchJson('/api/banks')),
    staleTime: STALE_TIME.banks,
    gcTime: GC_TIME.banks,
  });
}
