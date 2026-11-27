import { voucherKeys } from '@/api-hooks/transaction/transaction.keys';
import { GC_TIME, STALE_TIME } from '@/common/constant';
import { fetchJson } from '@/common/utils/http';
import { useQuery } from '@tanstack/react-query';
import { parseVouchers } from './voucher.model';

export function useVouchers() {
  return useQuery({
    queryKey: voucherKeys.list(),
    queryFn: async () => parseVouchers(await fetchJson('/api/vouchers')),
    staleTime: STALE_TIME.vouchers,
    gcTime: GC_TIME.vouchers,
  });
}
