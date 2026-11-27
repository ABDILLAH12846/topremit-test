'use client';

import { useRateTransaction } from '@/api-hooks/transaction/transaction.mutation';
import { Rating } from '@/components/ui/rating';
import { Text, VStack } from '@chakra-ui/react';
import { useState } from 'react';

export function StarRating({
  transactionId,
  initialRating,
}: {
  transactionId: string;
  initialRating?: number;
}) {
  const mutation = useRateTransaction(transactionId);
  const [sent, setSent] = useState(false);

  const rated = initialRating !== undefined || sent;

  return (
    <VStack align="start" gap="2">
      <Text fontWeight="semibold">How was your transfer?</Text>
      {rated ? (
        <Text color="teal.600" fontSize="sm">
          Thank you for your feedback!
        </Text>
      ) : (
        <Rating
          value={mutation.data ?? 0}
          onValueChange={(details) => {
            mutation.mutate(details.value, { onSuccess: () => setSent(true) });
          }}
          label="Transfer rating"
          size="lg"
        />
      )}
      {mutation.isError && (
        <Text color="red.600" fontSize="sm" role="alert">
          Could not send your rating. Please try again.
        </Text>
      )}
    </VStack>
  );
}
