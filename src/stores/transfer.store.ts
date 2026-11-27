import type { Bank } from '@/api-hooks/bank/bank.model';
import type { Country } from '@/api-hooks/country/country.model';
import type { Service, Speed } from '@/api-hooks/fee/fee.model';
import type { RecipientDetails } from '@/api-hooks/transaction/transaction.model';
import type { Voucher } from '@/api-hooks/voucher/voucher.model';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CalculatorDraft {
  country: Country;
  sendAmount: number;
  receiveAmount: number;
  service: Service;
  speed: Speed;
  rate: number;
  fee: number;
}

interface TransferState {
  calculator: CalculatorDraft | null;
  recipient: RecipientDetails | null;
  payFromBank: Bank | null;
  voucher: Voucher | null;
  lastTransactionId: string | null;
  _hasHydrated: boolean;
  setCalculator: (calculator: CalculatorDraft) => void;
  setRecipient: (recipient: RecipientDetails) => void;
  setPayFromBank: (bank: Bank) => void;
  setVoucher: (voucher: Voucher | null) => void;
  setLastTransactionId: (id: string | null) => void;
  setHasHydrated: (value: boolean) => void;
  reset: () => void;
}

const initialState = {
  calculator: null,
  recipient: null,
  payFromBank: null,
  voucher: null,
  lastTransactionId: null,
};

export const useTransferStore = create<TransferState>()(
  persist(
    (set) => ({
      ...initialState,
      _hasHydrated: false,
      setCalculator: (calculator) => set({ calculator }),
      setRecipient: (recipient) => set({ recipient }),
      setPayFromBank: (payFromBank) => set({ payFromBank }),
      setVoucher: (voucher) => set({ voucher }),
      setLastTransactionId: (lastTransactionId) => set({ lastTransactionId }),
      setHasHydrated: (_hasHydrated) => set({ _hasHydrated }),
      reset: () => set(initialState),
    }),
    {
      name: 'topremit-transfer-draft',
      skipHydration: true,
      partialize: ({ calculator, recipient, payFromBank, voucher, lastTransactionId }) => ({
        calculator,
        recipient,
        payFromBank,
        voucher,
        lastTransactionId,
      }),
    },
  ),
);
