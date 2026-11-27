import type { Transaction } from '@/api-hooks/transaction/transaction.model';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface HistoryState {
  transactions: Transaction[];
  _hasHydrated: boolean;
  addTransaction: (transaction: Transaction) => void;
  rateTransaction: (id: string, rating: number) => void;
  setHasHydrated: (value: boolean) => void;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      transactions: [],
      _hasHydrated: false,
      addTransaction: (transaction) =>
        set((state) => ({ transactions: [transaction, ...state.transactions] })),
      rateTransaction: (id, rating) =>
        set((state) => ({
          transactions: state.transactions.map((transaction) =>
            transaction.id === id ? { ...transaction, rating } : transaction,
          ),
        })),
      setHasHydrated: (_hasHydrated) => set({ _hasHydrated }),
    }),
    {
      name: 'topremit-transactions',
      skipHydration: true,
      partialize: ({ transactions }) => ({ transactions }),
    },
  ),
);
