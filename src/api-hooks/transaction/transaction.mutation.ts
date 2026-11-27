import { transactionKeys } from '@/api-hooks/transaction/transaction.keys';
import { postJson } from '@/common/utils/http';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useHistoryStore } from '@/stores/history.store';
import type { CreateTransactionInput, Transaction } from './transaction.model';
import { parseTransaction } from './transaction.model';

export function useCreateTransaction() {
  const queryClient = useQueryClient();
  const addTransaction = useHistoryStore((state) => state.addTransaction);

  return useMutation({
    mutationFn: async (input: CreateTransactionInput): Promise<Transaction> =>
      parseTransaction(await postJson('/api/transactions', input)),
    onSuccess: (transaction) => {
      addTransaction(transaction);
      void queryClient.invalidateQueries({ queryKey: transactionKeys.all });
    },
  });
}

export function useRateTransaction(id: string) {
  const queryClient = useQueryClient();
  const rateTransaction = useHistoryStore((state) => state.rateTransaction);

  return useMutation({
    mutationFn: async (rating: number): Promise<number> => {
      await postJson(`/api/transactions/${id}/rate`, { rating });
      return rating;
    },
    onSuccess: (rating) => {
      rateTransaction(id, rating);
      void queryClient.invalidateQueries({ queryKey: transactionKeys.all });
    },
  });
}
