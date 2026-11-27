'use client';

import type { Transaction } from '@/api-hooks/transaction/transaction.model';
import { SummaryRow } from '@/components/common/SummaryRow';
import {
  DrawerBody,
  DrawerCloseTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerRoot,
  DrawerTitle,
} from '@/components/ui/drawer';
import { formatCurrency, formatDate, formatNumber } from '@/common/utils/format';
import { Text, VStack } from '@chakra-ui/react';
import { StatusBadge } from './StatusBadge';

interface TransactionDetailDrawerProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export default function TransactionDetailDrawer({
  transaction,
  onClose,
}: TransactionDetailDrawerProps) {
  return (
    <DrawerRoot
      open={transaction !== null}
      onOpenChange={(details) => {
        if (!details.open) onClose();
      }}
      placement={{ base: 'bottom', md: 'end' }}
    >
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Transfer details</DrawerTitle>
        </DrawerHeader>
        <DrawerCloseTrigger />
        <DrawerBody>
          {transaction && (
            <VStack align="stretch" gap="1">
              <SummaryRow label="Status" value={<StatusBadge status={transaction.status} />} />
              <SummaryRow label="ID" value={transaction.id} />
              <SummaryRow label="Date" value={formatDate(transaction.createdAt)} />
              <SummaryRow label="Recipient" value={transaction.recipient.fullName} />
              <SummaryRow label="Bank" value={transaction.recipient.bankName} />
              <SummaryRow label="Account" value={transaction.recipient.accountNumber} />
              <SummaryRow label="Purpose" value={transaction.recipient.purpose} />
              <SummaryRow label="Destination" value={transaction.countryName} />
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
              <SummaryRow label="Total" value={formatCurrency(transaction.total, 'IDR')} strong />
              {transaction.rating && (
                <Text fontSize="sm" color="fg.muted">
                  Your rating: {transaction.rating}/5
                </Text>
              )}
            </VStack>
          )}
        </DrawerBody>
      </DrawerContent>
    </DrawerRoot>
  );
}
