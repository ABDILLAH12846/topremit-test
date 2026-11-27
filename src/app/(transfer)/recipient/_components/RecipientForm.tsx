'use client';

import { TRANSFER_PURPOSES } from '@/common/constant';
import { LoadingState } from '@/components/common/LoadingState';
import { ErrorState } from '@/components/common/ErrorState';
import { PageContainer } from '@/components/layout/PageContainer';
import { Field } from '@/components/ui/field';
import { NativeSelectField, NativeSelectRoot } from '@/components/ui/native-select';
import { Button, Input, Text, VStack } from '@chakra-ui/react';
import { Controller } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/common/routes';
import { useStepGuard } from '@/hooks/useStepGuard';
import { BankSelect } from '@/components/common/BankSelect';
import { NoteField } from './NoteField';
import { useRecipientForm } from '../_hooks/useRecipientForm';

export function RecipientScreen() {
  const { isChecking } = useStepGuard('recipient');
  const { form, banksQuery, submit } = useRecipientForm();
  const router = useRouter();

  if (isChecking) return <LoadingState label="Checking your transfer…" />;

  return (
    <PageContainer>
      <Text fontSize="2xl" fontWeight="bold" mb="1">
        Who are you sending to?
      </Text>
      <Text color="fg.muted" fontSize="sm" mb="6">
        We need a few details about the recipient.
      </Text>

      <VStack as="form" gap="4" align="stretch" onSubmit={submit}>
        {banksQuery.isError ? (
          <ErrorState message="Could not load banks." onRetry={() => void banksQuery.refetch()} />
        ) : (
          <Controller
            control={form.control}
            name="bankId"
            render={({ field, fieldState }) => (
              <BankSelect
                banks={banksQuery.data ?? []}
                value={field.value ?? ''}
                onChange={field.onChange}
                error={fieldState.error?.message}
                disabled={banksQuery.isPending}
              />
            )}
          />
        )}

        <Controller
          control={form.control}
          name="accountNumber"
          render={({ field, fieldState }) => (
            <Field
              label="Account number"
              errorText={fieldState.error?.message}
              invalid={Boolean(fieldState.error)}
            >
              <Input
                ref={field.ref}
                inputMode="numeric"
                autoComplete="off"
                value={field.value ?? ''}
                onChange={(event) => field.onChange(event.target.value.replace(/\D/g, ''))}
                onBlur={field.onBlur}
                aria-invalid={Boolean(fieldState.error)}
              />
            </Field>
          )}
        />

        <Field
          label="Full name"
          errorText={form.formState.errors.fullName?.message}
          invalid={Boolean(form.formState.errors.fullName)}
        >
          <Input
            {...form.register('fullName')}
            autoComplete="name"
            aria-invalid={Boolean(form.formState.errors.fullName)}
          />
        </Field>

        <Controller
          control={form.control}
          name="purpose"
          render={({ field, fieldState }) => (
            <Field
              label="Transfer purpose"
              errorText={fieldState.error?.message}
              invalid={Boolean(fieldState.error)}
            >
              <NativeSelectRoot>
                <NativeSelectField
                  ref={field.ref}
                  items={[
                    { value: '', label: 'Select a purpose' },
                    ...TRANSFER_PURPOSES.map((purpose) => ({
                      value: purpose,
                      label: purpose,
                    })),
                  ]}
                  value={field.value ?? ''}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  aria-invalid={Boolean(fieldState.error)}
                />
              </NativeSelectRoot>
            </Field>
          )}
        />

        <Field
          label="Email (optional)"
          errorText={form.formState.errors.email?.message}
          invalid={Boolean(form.formState.errors.email)}
        >
          <Input
            {...form.register('email')}
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(form.formState.errors.email)}
          />
        </Field>

        <Controller
          control={form.control}
          name="note"
          render={({ field, fieldState }) => (
            <NoteField
              inputRef={field.ref}
              value={field.value ?? ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />

        <Button type="submit" colorPalette="teal" size="lg" w="full" mt="2">
          Continue
        </Button>
        <Button
          type="button"
          variant="ghost"
          w="full"
          onClick={() => router.push(ROUTES.calculator)}
        >
          Back
        </Button>
      </VStack>
    </PageContainer>
  );
}
