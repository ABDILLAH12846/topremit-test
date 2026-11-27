'use client';

import { formatAmountInput, parseAmountInput, toEditingText } from '@/common/helpers/amountInput';
import { Field } from '@/components/ui/field';
import { Input } from '@chakra-ui/react';
import { useState, type Ref } from 'react';

interface AmountFieldProps {
  label: string;
  value?: number;
  onChange: (value: number | undefined) => void;
  decimals: number;
  error?: string;
  disabled?: boolean;
  inputRef?: Ref<HTMLInputElement>;
  onEnter?: () => void;
}

export function AmountField({
  label,
  value,
  onChange,
  decimals,
  error,
  disabled,
  inputRef,
  onEnter,
}: AmountFieldProps) {
  const [focused, setFocused] = useState(false);
  const [trailingComma, setTrailingComma] = useState(false);

  // While focused the raw digits stay put, so formatting never moves the caret.
  const base = focused
    ? toEditingText(value ?? null, decimals)
    : formatAmountInput(value ?? null, decimals);
  const text = focused && trailingComma && decimals > 0 ? `${base},` : base;

  return (
    <Field label={label} errorText={error} invalid={Boolean(error)}>
      <Input
        ref={inputRef}
        inputMode={decimals === 0 ? 'numeric' : 'decimal'}
        autoComplete="off"
        value={text}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        onFocus={() => setFocused(true)}
        onBlur={() => {
          setFocused(false);
          setTrailingComma(false);
        }}
        onChange={(event) => {
          const raw = event.target.value;
          setTrailingComma(decimals > 0 && raw.endsWith(','));
          onChange(parseAmountInput(raw, decimals) ?? undefined);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter') onEnter?.();
        }}
      />
    </Field>
  );
}
