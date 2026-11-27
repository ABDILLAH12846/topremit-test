'use client';

import type { Transaction } from '@/api-hooks/transaction/transaction.model';
import { SummaryRow } from '@/components/common/SummaryRow';
import { formatCurrency, formatDate, formatNumber } from '@/common/utils/format';
import { Box, Text } from '@chakra-ui/react';

export function TransactionDetails({ transaction }: { transaction: Transaction }) {
  return (
    <Box borderWidth="1px" rounded="lg" p="4" w="full">
      <Text fontWeight="semibold" mb="2">
        Transaction details
      </Text>
      <SummaryRow label="ID" value={transaction.id} />
      <SummaryRow label="Status" value={transaction.status} />
      <SummaryRow label="Date" value={formatDate(transaction.createdAt)} />
      <SummaryRow label="Recipient" value={transaction.recipient.fullName} />
      <SummaryRow
        label="Destination"
        value={`${transaction.countryName} (${transaction.currency})`}
      />
      <SummaryRow label="Sent" value={formatCurrency(transaction.sendAmount, 'IDR')} />
      <SummaryRow
        label="Received"
        value={formatCurrency(transaction.receiveAmount, transaction.currency)}
      />
      <SummaryRow
        label="Rate"
        value={`1 IDR = ${formatNumber(transaction.rate, 6)} ${transaction.currency}`}
      />
      <SummaryRow label="Fee" value={formatCurrency(transaction.fee, 'IDR')} />
      {transaction.discount > 0 && (
        <SummaryRow label="Discount" value={`-${formatCurrency(transaction.discount, 'IDR')}`} />
      )}
      <SummaryRow label="Total" value={formatCurrency(transaction.total, 'IDR')} strong />
    </Box>
  );
}
