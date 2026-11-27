'use client';

import { SummaryRow } from '@/components/common/SummaryRow';
import { formatNumber } from '@/common/utils/format';
import { Box, Text } from '@chakra-ui/react';

interface RateSummaryProps {
  currency: string | null;
  rate: number | null;
  receiveAmount?: number;
}

export function RateSummary({ currency, rate, receiveAmount }: RateSummaryProps) {
  return (
    <Box bg="bg.subtle" rounded="lg" p="4">
      <Text fontWeight="semibold" mb="2">
        Exchange rate
      </Text>
      <SummaryRow
        label={currency ? `1 IDR =` : 'Rate'}
        value={rate && currency ? `${formatNumber(rate, 6)} ${currency}` : '—'}
      />
      <SummaryRow
        label="Recipient gets"
        value={receiveAmount !== undefined && currency ? formatNumber(receiveAmount, 2) : '—'}
        strong
      />
    </Box>
  );
}
