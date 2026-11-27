'use client';

import { useTransaction } from '@/api-hooks/transaction/transaction.query';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/layout/PageContainer';
import { ROUTES } from '@/common/routes';
import { useStepGuard } from '@/hooks/useStepGuard';
import { useTransferStore } from '@/stores/transfer.store';
import { SuccessCard } from './SuccessCard';

export function SuccessScreen() {
  const { isChecking } = useStepGuard('success');
  const lastTransactionId = useTransferStore((state) => state.lastTransactionId);
  const transactionQuery = useTransaction(lastTransactionId);

  if (isChecking || transactionQuery.isPending) {
    return <LoadingState label="Loading your transfer…" />;
  }

  if (transactionQuery.isError) {
    return (
      <ErrorState
        message="Could not load the transaction."
        onRetry={() => void transactionQuery.refetch()}
      />
    );
  }

  if (!transactionQuery.data) {
    return (
      <EmptyState
        message="No recent transfer found."
        actionLabel="Start a transfer"
        actionHref={ROUTES.calculator}
      />
    );
  }

  return (
    <PageContainer>
      <SuccessCard transaction={transactionQuery.data} />
    </PageContainer>
  );
}
