'use client';

import type { Transaction } from '@/api-hooks/transaction/transaction.model';
import { VStack } from '@chakra-ui/react';
import { TransactionItem } from './TransactionItem';

export function TransactionList({
  transactions,
  onSelect,
}: {
  transactions: Transaction[];
  onSelect: (transaction: Transaction) => void;
}) {
  return (
    <VStack gap="3" align="stretch">
      {transactions.map((transaction) => (
        <TransactionItem
          key={transaction.id}
          transaction={transaction}
          onSelect={() => onSelect(transaction)}
        />
      ))}
    </VStack>
  );
}
