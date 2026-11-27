'use client';

import type { Transaction } from '@/api-hooks/transaction/transaction.model';
import { formatCurrency, formatDate } from '@/common/utils/format';
import { Box, Flex, Text } from '@chakra-ui/react';
import { StatusBadge } from './StatusBadge';

export function TransactionItem({
  transaction,
  onSelect,
}: {
  transaction: Transaction;
  onSelect: () => void;
}) {
  return (
    <Box
      as="button"
      w="full"
      textAlign="left"
      borderWidth="1px"
      rounded="lg"
      p="4"
      onClick={onSelect}
      cursor="pointer"
    >
      <Flex justify="space-between" gap="3" align="center">
        <Box>
          <Text fontWeight="semibold">{transaction.recipient.fullName}</Text>
          <Text fontSize="xs" color="fg.muted">
            {formatDate(transaction.createdAt)}
          </Text>
        </Box>
        <Box textAlign="right">
          <Text fontWeight="semibold">{formatCurrency(transaction.sendAmount, 'IDR')}</Text>
          <StatusBadge status={transaction.status} />
        </Box>
      </Flex>
    </Box>
  );
}
