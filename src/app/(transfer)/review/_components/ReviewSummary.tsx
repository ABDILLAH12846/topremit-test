'use client';

import type { CalculatorDraft } from '@/stores/transfer.store';
import type { RecipientDetails } from '@/api-hooks/transaction/transaction.model';
import { SummaryRow } from '@/components/common/SummaryRow';
import { formatCurrency, formatNumber } from '@/common/utils/format';
import { Box, Text } from '@chakra-ui/react';

interface ReviewSummaryProps {
  calculator: CalculatorDraft;
  recipient: RecipientDetails;
  discount: number;
  total: number;
}

export function ReviewSummary({ calculator, recipient, discount, total }: ReviewSummaryProps) {
  const { country, sendAmount, receiveAmount, rate, fee, service, speed } = calculator;

  return (
    <Box borderWidth="1px" rounded="lg" p="4">
      <Text fontWeight="semibold" mb="2">
        Transfer summary
      </Text>
      <SummaryRow label="To" value={`${recipient.fullName} · ${recipient.bankName}`} />
      <SummaryRow label="Account" value={recipient.accountNumber} />
      <SummaryRow label="Purpose" value={recipient.purpose} />
      <SummaryRow label="You send" value={formatCurrency(sendAmount, 'IDR')} />
      <SummaryRow label="Recipient gets" value={formatCurrency(receiveAmount, country.currency)} />
      <SummaryRow label="Rate" value={`1 IDR = ${formatNumber(rate, 6)} ${country.currency}`} />
      <SummaryRow label="Service" value={service === 'bank' ? 'Bank transfer' : 'E-wallet'} />
      <SummaryRow label="Speed" value={speed === 'instant' ? 'Instant' : 'Regular'} />
      <SummaryRow label="Fee" value={formatCurrency(fee, 'IDR')} />
      {discount > 0 && (
        <SummaryRow
          label="Discount"
          value={`-${formatCurrency(discount, 'IDR')}`}
          color="teal.600"
        />
      )}
      <SummaryRow
        label="Total to pay"
        value={formatCurrency(total, 'IDR')}
        strong
        color="teal.600"
      />
    </Box>
  );
}
