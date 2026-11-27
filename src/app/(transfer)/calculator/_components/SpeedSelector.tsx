'use client';

import { isSpeed, type Speed } from '@/api-hooks/fee/fee.model';
import { Field } from '@/components/ui/field';
import { SegmentedControl } from '@/components/ui/segmented-control';

export function SpeedSelector({
  value,
  onChange,
}: {
  value: Speed;
  onChange: (value: Speed) => void;
}) {
  return (
    <Field label="Speed">
      <SegmentedControl
        w="full"
        value={value}
        items={[
          { label: 'Regular', value: 'regular' },
          { label: 'Instant', value: 'instant' },
        ]}
        onValueChange={(details) => {
          const next = details.value?.[0];
          if (isSpeed(next)) onChange(next);
        }}
      />
    </Field>
  );
}
