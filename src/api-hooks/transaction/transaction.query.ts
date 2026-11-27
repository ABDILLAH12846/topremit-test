import { transactionKeys } from '@/api-hooks/transaction/transaction.keys';
import { delay } from '@/common/utils/delay';
import { useQuery } from '@tanstack/react-query';
import { useHistoryStore } from '@/stores/history.store';

export function useTransactions() {
  const hydrated = useHistoryStore((state) => state._hasHydrated);

  return useQuery({
    queryKey: transactionKeys.list(),
    queryFn: async () => {
      await delay(350);
      return useHistoryStore.getState().transactions;
    },
    enabled: hydrated,
  });
}

export function useTransaction(id: string | null) {
  const hydrated = useHistoryStore((state) => state._hasHydrated);

  return useQuery({
    queryKey: transactionKeys.detail(id ?? 'none'),
    queryFn: async () => {
      await delay(250);
      return (
        useHistoryStore.getState().transactions.find((transaction) => transaction.id === id) ?? null
      );
    },
    enabled: hydrated && id !== null,
  });
}
