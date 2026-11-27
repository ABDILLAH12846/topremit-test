'use client';

import type { CalculatorDraft } from '@/stores/transfer.store';
import type { RecipientDetails } from '@/api-hooks/transaction/transaction.model';
import { SummaryRow } from '@/components/common/SummaryRow';
import {
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogRoot,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button, Text, VStack } from '@chakra-ui/react';
import { formatCurrency } from '@/common/utils/format';

interface ConfirmTransferDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  calculator: CalculatorDraft;
  recipient: RecipientDetails;
  total: number;
  isSending: boolean;
  error: string | null;
  onConfirm: () => void;
}

export default function ConfirmTransferDialog({
  open,
  onOpenChange,
  calculator,
  recipient,
  total,
  isSending,
  error,
  onConfirm,
}: ConfirmTransferDialogProps) {
  return (
    <DialogRoot open={open} onOpenChange={(details) => onOpenChange(details.open)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirm transfer</DialogTitle>
        </DialogHeader>
        <DialogCloseTrigger disabled={isSending} />
        <DialogBody>
          <VStack align="stretch" gap="3">
            <Text>
              Send <strong>{formatCurrency(calculator.sendAmount, 'IDR')}</strong> to{' '}
              <strong>{recipient.fullName}</strong>?
            </Text>
            <SummaryRow
              label="Recipient gets"
              value={formatCurrency(calculator.receiveAmount, calculator.country.currency)}
            />
            <SummaryRow label="Fee" value={formatCurrency(calculator.fee, 'IDR')} />
            <SummaryRow label="Total to pay" value={formatCurrency(total, 'IDR')} strong />
            {error && (
              <Text color="red.600" role="alert" fontSize="sm">
                {error} Please try again.
              </Text>
            )}
          </VStack>
        </DialogBody>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)} disabled={isSending}>
            Cancel
          </Button>
          <Button colorPalette="teal" onClick={onConfirm} loading={isSending} disabled={isSending}>
            Confirm and send
          </Button>
        </DialogFooter>
      </DialogContent>
    </DialogRoot>
  );
}
