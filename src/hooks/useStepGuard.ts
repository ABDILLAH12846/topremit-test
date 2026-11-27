import { ROUTES } from '@/common/routes';
import { useHistoryStore } from '@/stores/history.store';
import { useTransferStore } from '@/stores/transfer.store';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export type Step = 'recipient' | 'review' | 'success';

export function useStepGuard(step: Step) {
  const router = useRouter();
  const hydrated = useTransferStore((state) => state._hasHydrated);
  const calculator = useTransferStore((state) => state.calculator);
  const recipient = useTransferStore((state) => state.recipient);
  const lastTransactionId = useTransferStore((state) => state.lastTransactionId);
  const hasTransaction = useHistoryStore((state) =>
    state.transactions.some((transaction) => transaction.id === lastTransactionId),
  );

  const isReady =
    step === 'recipient'
      ? calculator !== null
      : step === 'review'
        ? calculator !== null && recipient !== null
        : lastTransactionId !== null && hasTransaction;

  const fallback =
    step === 'review' && calculator !== null && recipient === null
      ? ROUTES.recipient
      : ROUTES.calculator;

  useEffect(() => {
    if (!hydrated || isReady) return;
    router.replace(fallback);
  }, [fallback, hydrated, isReady, router]);

  return {
    isChecking: !hydrated || !isReady,
    isReady: hydrated && isReady,
  };
}
