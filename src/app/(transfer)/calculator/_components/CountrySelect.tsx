'use client';

import type { Country } from '@/api-hooks/country/country.model';
import { createListCollection } from '@chakra-ui/react';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { Field } from '@/components/ui/field';
import {
  ComboboxContent,
  ComboboxControl,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemText,
  ComboboxRoot,
} from '@/components/ui/combobox';

interface CountrySelectProps {
  countries: Country[];
  value: Country | null;
  onChange: (country: Country | null) => void;
  error?: string;
  disabled?: boolean;
}

interface CountryItem {
  label: string;
  value: string;
  flagUrl: string;
}

export function CountrySelect({ countries, value, onChange, error, disabled }: CountrySelectProps) {
  const [search, setSearch] = useState('');

  const items = useMemo<CountryItem[]>(
    () =>
      countries.map((country) => ({
        label: `${country.name} (${country.currency})`,
        value: country.code,
        flagUrl: country.flagUrl,
      })),
    [countries],
  );

  const collection = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = query
      ? items.filter((item) => item.label.toLowerCase().includes(query))
      : items;
    return createListCollection({ items: filtered });
  }, [items, search]);

  return (
    <ComboboxRoot
      collection={collection}
      value={value ? [value.code] : []}
      disabled={disabled}
      onInputValueChange={(details) => setSearch(details.inputValue)}
      onValueChange={(details) => {
        const code = details.value[0];
        const selected = countries.find((country) => country.code === code) ?? null;
        onChange(selected);
      }}
    >
      <Field label="Send to" errorText={error} invalid={Boolean(error)}>
        <ComboboxControl>
          <ComboboxInput
            placeholder="Search country"
            aria-label="Send to country"
            aria-invalid={Boolean(error)}
          />
        </ComboboxControl>
      </Field>
      <ComboboxContent>
        <ComboboxEmpty>No countries found</ComboboxEmpty>
        {collection.items.map((item) => (
          <ComboboxItem key={item.value} item={item}>
            <Image src={item.flagUrl} alt="" width={24} height={16} />
            <ComboboxItemText>{item.label}</ComboboxItemText>
          </ComboboxItem>
        ))}
      </ComboboxContent>
    </ComboboxRoot>
  );
}
