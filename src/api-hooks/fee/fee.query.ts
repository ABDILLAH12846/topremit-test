import { feeKeys } from '@/api-hooks/transaction/transaction.keys';
import { AMOUNT_LIMITS, GC_TIME, STALE_TIME } from '@/common/constant';
import { fetchJson } from '@/common/utils/http';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { FeeParams } from './fee.model';
import { parseFee } from './fee.model';

export function useTransferFee({ amount, service, speed }: FeeParams) {
  return useQuery({
    queryKey: feeKeys.quote({ amount, service, speed }),
    queryFn: async () => {
      const params = new URLSearchParams({
        amount: String(amount),
        service,
        speed,
      });
      return parseFee(await fetchJson(`/api/fees?${params.toString()}`));
    },
    enabled: amount >= AMOUNT_LIMITS.min,
    staleTime: STALE_TIME.fees,
    gcTime: GC_TIME.fees,
    placeholderData: keepPreviousData,
  });
}
