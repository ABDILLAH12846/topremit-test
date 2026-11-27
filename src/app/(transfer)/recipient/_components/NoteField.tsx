'use client';

import { NOTE_MAX_LENGTH } from '@/common/constant';
import { Field } from '@/components/ui/field';
import { Text, Textarea } from '@chakra-ui/react';
import type { Ref } from 'react';

interface NoteFieldProps {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  inputRef: Ref<HTMLTextAreaElement>;
  error?: string;
}

export function NoteField({ value, onChange, onBlur, inputRef, error }: NoteFieldProps) {
  return (
    <Field
      label="Note (optional)"
      errorText={error}
      helperText={
        <Text textAlign="right" fontSize="xs" color="fg.muted">
          {value.length}/{NOTE_MAX_LENGTH}
        </Text>
      }
      invalid={Boolean(error)}
    >
      <Textarea
        ref={inputRef}
        rows={3}
        value={value}
        placeholder="Add a note for the recipient"
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
      />
    </Field>
  );
}
