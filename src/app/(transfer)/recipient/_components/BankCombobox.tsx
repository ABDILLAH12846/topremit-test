'use client';

import type { Bank } from '@/api-hooks/bank/bank.model';
import { Field } from '@/components/ui/field';
import {
  ComboboxContent,
  ComboboxControl,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxRoot,
} from '@/components/ui/combobox';
import { Badge, createListCollection, Text } from '@chakra-ui/react';
import { useMemo, useState } from 'react';

interface BankComboboxProps {
  banks: Bank[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

export function BankCombobox({ banks, value, onChange, error, disabled }: BankComboboxProps) {
  const [search, setSearch] = useState('');

  const collection = useMemo(() => {
    const query = search.trim().toLowerCase();
    const items = banks
      .filter((bank) => !query || bank.name.toLowerCase().includes(query))
      .map((bank) => ({
        value: bank.id,
        label: bank.name,
        type: bank.type,
      }));
    return createListCollection({ items });
  }, [banks, search]);

  return (
    <ComboboxRoot
      collection={collection}
      value={value ? [value] : []}
      disabled={disabled}
      onInputValueChange={(details) => setSearch(details.inputValue)}
      onValueChange={(details) => {
        const next = details.value?.[0];
        if (next) onChange(next);
      }}
    >
      <Field label="Bank or e-wallet" errorText={error} invalid={Boolean(error)}>
        <ComboboxControl>
          <ComboboxInput
            placeholder="Search bank"
            aria-label="Bank or e-wallet"
            aria-invalid={Boolean(error)}
          />
        </ComboboxControl>
      </Field>
      <ComboboxContent>
        <ComboboxEmpty>No bank found</ComboboxEmpty>
        {collection.items.map((item) => (
          <ComboboxItem key={item.value} item={item}>
            <Text flex="1">{item.label}</Text>
            <Badge size="sm" colorPalette={item.type === 'bank' ? 'blue' : 'purple'}>
              {item.type === 'bank' ? 'Bank' : 'E-wallet'}
            </Badge>
          </ComboboxItem>
        ))}
      </ComboboxContent>
    </ComboboxRoot>
  );
}
