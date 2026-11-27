'use client';

import type { Transaction } from '@/api-hooks/transaction/transaction.model';
import { ROUTES } from '@/common/routes';
import { Button, Text, VStack } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { useTransferStore } from '@/stores/transfer.store';
import { StarRating } from './StarRating';
import { TransactionDetails } from './TransactionDetails';

export function SuccessCard({ transaction }: { transaction: Transaction }) {
  const router = useRouter();
  const reset = useTransferStore((state) => state.reset);

  return (
    <VStack align="stretch" gap="5">
      <VStack gap="1" textAlign="center" py="4">
        <Text fontSize="3xl" aria-hidden>
          ✅
        </Text>
        <Text fontSize="2xl" fontWeight="bold">
          Money&apos;s on the way
        </Text>
        <Text color="fg.muted" fontSize="sm">
          Your transfer is being processed. We&apos;ll let you know when it arrives.
        </Text>
      </VStack>

      <TransactionDetails transaction={transaction} />
      <StarRating transactionId={transaction.id} initialRating={transaction.rating} />

      <Button
        colorPalette="teal"
        size="lg"
        w="full"
        onClick={() => {
          reset();
          router.push(ROUTES.calculator);
        }}
      >
        Make another transfer
      </Button>
      <Button variant="outline" w="full" onClick={() => router.push(ROUTES.history)}>
        View history
      </Button>
    </VStack>
  );
}
