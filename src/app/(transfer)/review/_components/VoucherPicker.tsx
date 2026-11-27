'use client';

import { useVouchers } from '@/api-hooks/voucher/voucher.query';
import { ErrorState } from '@/components/common/ErrorState';
import { Field } from '@/components/ui/field';
import { Badge, Button, Flex, HStack, Input, Text, VStack } from '@chakra-ui/react';
import type { Voucher } from '@/api-hooks/voucher/voucher.model';
import { useState } from 'react';
interface VoucherPickerProps {
  value: Voucher | null;
  onChange: (voucher: Voucher | null) => void;
}

export function VoucherPicker({ value, onChange }: VoucherPickerProps) {
  const vouchersQuery = useVouchers();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  function apply(nextCode: string) {
    const normalized = nextCode.trim().toUpperCase();
    const found = (vouchersQuery.data ?? []).find((voucher) => voucher.code === normalized);
    if (!found) {
      setError('That code is not valid');
      return;
    }
    onChange(found);
    setCode(normalized);
    setError(null);
  }

  return (
    <VStack align="stretch" gap="2">
      <Field label="Promo code (optional)" errorText={error ?? undefined} invalid={Boolean(error)}>
        <Flex gap="2">
          <Input
            value={code}
            placeholder="Enter code"
            onChange={(event) => setCode(event.target.value)}
            aria-invalid={Boolean(error)}
          />
          <Button variant="outline" onClick={() => apply(code)} disabled={!code.trim()}>
            Apply
          </Button>
        </Flex>
      </Field>
      {value && (
        <HStack justify="space-between">
          <Badge colorPalette="teal">{value.code} applied</Badge>
          <Button
            variant="plain"
            size="sm"
            onClick={() => {
              onChange(null);
              setCode('');
            }}
          >
            Remove
          </Button>
        </HStack>
      )}
      {vouchersQuery.isError ? (
        <ErrorState message="Could not load promos." onRetry={() => void vouchersQuery.refetch()} />
      ) : (
        <Text fontSize="xs" color="fg.muted">
          Available: {(vouchersQuery.data ?? []).map((voucher) => voucher.code).join(', ')}
        </Text>
      )}
    </VStack>
  );
}
