'use client';

import { SummaryRow } from '@/components/common/SummaryRow';
import { calculateTotal } from '@/common/helpers/calculateTotal';
import { formatCurrency } from '@/common/utils/format';
import { Box, Text } from '@chakra-ui/react';

export function FeeBreakdown({ sendAmount, fee }: { sendAmount: number; fee?: number }) {
  return (
    <Box rounded="lg" p="4" borderWidth="1px">
      <Text fontWeight="semibold" mb="2">
        Fee breakdown
      </Text>
      <SummaryRow label="You send" value={formatCurrency(sendAmount, 'IDR')} />
      <SummaryRow
        label="Transfer fee"
        value={fee === undefined ? '—' : formatCurrency(fee, 'IDR')}
      />
      <SummaryRow
        label="Total to pay"
        value={formatCurrency(calculateTotal(sendAmount, fee ?? 0), 'IDR')}
        strong
        color="teal.600"
      />
    </Box>
  );
}
