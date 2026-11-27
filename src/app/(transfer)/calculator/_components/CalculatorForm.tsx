'use client';

import { ErrorState } from '@/components/common/ErrorState';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button, Text, VStack } from '@chakra-ui/react';
import { useTransferStore } from '@/stores/transfer.store';
import { AmountField } from './AmountField';
import { CountrySelect } from './CountrySelect';
import { FeeBreakdown } from './FeeBreakdown';
import { RateSummary } from './RateSummary';
import { ServiceSelector } from './ServiceSelector';
import { SpeedSelector } from './SpeedSelector';
import { useCalculatorForm } from '../_hooks/useCalculatorForm';

export function CalculatorScreen() {
  const hydrated = useTransferStore((state) => state._hasHydrated);
  if (!hydrated) return <LoadingState label="Restoring your transfer…" />;
  return <CalculatorForm />;
}

function CalculatorForm() {
  const form = useCalculatorForm();
  const { formState, register } = form.form;

  return (
    <PageContainer>
      <Text fontSize="2xl" fontWeight="bold" mb="1">
        How much are you sending?
      </Text>
      <Text color="fg.muted" fontSize="sm" mb="6">
        Enter an amount to see the live conversion and fee.
      </Text>

      <VStack gap="4" align="stretch">
        {form.ratesQuery.isError && (
          <ErrorState
            message="Could not load exchange rates."
            onRetry={() => void form.ratesQuery.refetch()}
          />
        )}
        {form.countriesQuery.isError && (
          <ErrorState
            message="Could not load destination countries."
            onRetry={() => void form.countriesQuery.refetch()}
          />
        )}

        {form.countriesQuery.isPending ? (
          <LoadingState label="Loading countries…" />
        ) : (
          <CountrySelect
            countries={form.countries}
            value={form.country}
            onChange={form.setCountry}
            disabled={form.ratesQuery.isPending}
          />
        )}

        <AmountField
          label="You send (IDR)"
          value={form.sendAmount ?? undefined}
          onChange={form.changeSend}
          decimals={0}
          error={formState.errors.sendAmount?.message}
          disabled={form.rate === null}
          inputRef={register('sendAmount').ref}
          onEnter={form.submit}
        />

        <AmountField
          label={`Recipient receives${form.country ? ` (${form.country.currency})` : ''}`}
          value={form.receiveAmount ?? undefined}
          onChange={form.changeReceive}
          decimals={2}
          error={formState.errors.receiveAmount?.message}
          disabled={form.rate === null}
          inputRef={register('receiveAmount').ref}
          onEnter={form.submit}
        />

        <ServiceSelector value={form.service} onChange={form.setService} />
        <SpeedSelector value={form.speed} onChange={form.setSpeed} />

        {form.feeQuery.isError && (
          <ErrorState
            message="Could not load the transfer fee."
            onRetry={() => void form.feeQuery.refetch()}
          />
        )}

        <RateSummary
          currency={form.country?.currency ?? null}
          rate={form.rate}
          receiveAmount={form.receiveAmount ?? undefined}
        />
        <FeeBreakdown sendAmount={form.sendAmount ?? 0} fee={form.fee} />

        <Button
          colorPalette="teal"
          size="lg"
          w="full"
          mt="2"
          onClick={form.submit}
          disabled={!form.canContinue}
          loading={form.isLoading}
        >
          Continue
        </Button>
      </VStack>
    </PageContainer>
  );
}
