'use client';

import { useTransactions } from '@/api-hooks/transaction/transaction.query';
import type { Transaction } from '@/api-hooks/transaction/transaction.model';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/layout/PageContainer';
import { ROUTES } from '@/common/routes';
import { Text, VStack } from '@chakra-ui/react';
import dynamic from 'next/dynamic';
import { useMemo, useState } from 'react';
import { TransactionList } from './TransactionList';

const TransactionDetailDrawer = dynamic(() => import('./TransactionDetailDrawer'), {
  ssr: false,
});

export function HistoryScreen() {
  const query = useTransactions();
  const [selected, setSelected] = useState<Transaction | null>(null);
  const transactions = useMemo(
    () =>
      [...(query.data ?? [])].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [query.data],
  );

  return (
    <PageContainer>
      <Text fontSize="2xl" fontWeight="bold" mb="6">
        Your past transfers
      </Text>

      {query.isPending ? (
        <LoadingState label="Loading transfers…" />
      ) : query.isError ? (
        <ErrorState message="Could not load your transfers." onRetry={() => void query.refetch()} />
      ) : transactions.length === 0 ? (
        <EmptyState
          message="No transfers yet"
          actionLabel="Make a transfer"
          actionHref={ROUTES.calculator}
        />
      ) : (
        <VStack gap="3" align="stretch">
          <TransactionList transactions={transactions} onSelect={setSelected} />
        </VStack>
      )}

      <TransactionDetailDrawer transaction={selected} onClose={() => setSelected(null)} />
    </PageContainer>
  );
}
