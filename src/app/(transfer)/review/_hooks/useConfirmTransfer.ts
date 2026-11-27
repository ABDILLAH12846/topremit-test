import { useBanks } from '@/api-hooks/bank/bank.query';
import { useCreateTransaction } from '@/api-hooks/transaction/transaction.mutation';
import { calculateTotal, calculateVoucherDiscount } from '@/common/helpers/calculateTotal';
import { ROUTES } from '@/common/routes';
import { useTransferStore } from '@/stores/transfer.store';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function useConfirmTransfer() {
  const router = useRouter();
  const calculator = useTransferStore((state) => state.calculator);
  const recipient = useTransferStore((state) => state.recipient);
  const payFromBank = useTransferStore((state) => state.payFromBank);
  const voucher = useTransferStore((state) => state.voucher);
  const setPayFromBank = useTransferStore((state) => state.setPayFromBank);
  const setVoucher = useTransferStore((state) => state.setVoucher);
  const setLastTransactionId = useTransferStore((state) => state.setLastTransactionId);
  const banksQuery = useBanks();
  const createTransaction = useCreateTransaction();
  const [isDialogOpen, setDialogOpen] = useState(false);

  const discount = calculator
    ? calculateVoucherDiscount(voucher, calculator.sendAmount, calculator.fee)
    : 0;
  const total = calculator ? calculateTotal(calculator.sendAmount, calculator.fee, discount) : 0;

  const canReview = Boolean(calculator && recipient && payFromBank);

  const confirm = () => {
    if (!calculator || !recipient || !payFromBank) return;

    createTransaction.mutate(
      {
        countryCode: calculator.country.code,
        countryName: calculator.country.name,
        currency: calculator.country.currency,
        sendAmount: calculator.sendAmount,
        receiveAmount: calculator.receiveAmount,
        rate: calculator.rate,
        fee: calculator.fee,
        discount,
        total,
        service: calculator.service,
        speed: calculator.speed,
        payFromBank,
        recipient,
        ...(voucher ? { voucherCode: voucher.code } : {}),
      },
      {
        onSuccess: (transaction) => {
          setLastTransactionId(transaction.id);
          setDialogOpen(false);
          router.push(ROUTES.success);
        },
      },
    );
  };

  return {
    calculator,
    recipient,
    payFromBank,
    voucher,
    discount,
    total,
    canReview,
    banksQuery,
    setPayFromBank,
    setVoucher,
    isDialogOpen,
    setDialogOpen,
    confirm,
    isSending: createTransaction.isPending,
    error: createTransaction.error?.message ?? null,
  };
}
