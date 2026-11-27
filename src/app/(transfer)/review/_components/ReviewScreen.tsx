'use client';

import { BankSelect } from '@/components/common/BankSelect';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/layout/PageContainer';
import { Field } from '@/components/ui/field';
import { ROUTES } from '@/common/routes';
import { useStepGuard } from '@/hooks/useStepGuard';
import { Button, Text, VStack } from '@chakra-ui/react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { ReviewSummary } from './ReviewSummary';
import { useConfirmTransfer } from '../_hooks/useConfirmTransfer';
import { VoucherPicker } from './VoucherPicker';

const ConfirmTransferDialog = dynamic(() => import('./ConfirmTransferDialog'), {
  ssr: false,
});

export function ReviewScreen() {
  const { isChecking } = useStepGuard('review');
  const state = useConfirmTransfer();
  const router = useRouter();

  if (isChecking) return <LoadingState label="Checking your transfer…" />;

  if (!state.calculator || !state.recipient) {
    return (
      <EmptyState
        message="Your transfer details are missing."
        actionLabel="Start a transfer"
        actionHref={ROUTES.calculator}
      />
    );
  }

  return (
    <PageContainer>
      <Text fontSize="2xl" fontWeight="bold" mb="1">
        Check before you send
      </Text>
      <Text color="fg.muted" fontSize="sm" mb="6">
        Review the details and choose where to pay from.
      </Text>

      <VStack gap="4" align="stretch">
        <ReviewSummary
          calculator={state.calculator}
          recipient={state.recipient}
          discount={state.discount}
          total={state.total}
        />

        {state.banksQuery.isError ? (
          <ErrorState
            message="Could not load banks."
            onRetry={() => void state.banksQuery.refetch()}
          />
        ) : (
          <Field label="Pay from">
            <BankSelect
              banks={state.banksQuery.data ?? []}
              value={state.payFromBank?.id ?? ''}
              onChange={(id) => {
                const bank = (state.banksQuery.data ?? []).find((item) => item.id === id);
                if (bank) state.setPayFromBank(bank);
              }}
              disabled={state.banksQuery.isPending}
            />
          </Field>
        )}

        <VoucherPicker value={state.voucher} onChange={state.setVoucher} />

        <Button
          colorPalette="teal"
          size="lg"
          w="full"
          disabled={!state.canReview}
          onClick={() => state.setDialogOpen(true)}
        >
          Continue
        </Button>
        <Button variant="ghost" w="full" onClick={() => router.push(ROUTES.recipient)}>
          Back
        </Button>
      </VStack>

      {state.isDialogOpen && (
        <ConfirmTransferDialog
          open={state.isDialogOpen}
          onOpenChange={state.setDialogOpen}
          calculator={state.calculator}
          recipient={state.recipient}
          total={state.total}
          isSending={state.isSending}
          error={state.error}
          onConfirm={state.confirm}
        />
      )}
    </PageContainer>
  );
}
