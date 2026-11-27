'use client';

import { isService, type Service } from '@/api-hooks/fee/fee.model';
import { Field } from '@/components/ui/field';
import { SegmentedControl } from '@/components/ui/segmented-control';

export function ServiceSelector({
  value,
  onChange,
}: {
  value: Service;
  onChange: (value: Service) => void;
}) {
  return (
    <Field label="Service">
      <SegmentedControl
        w="full"
        value={value}
        items={[
          { label: 'Bank transfer', value: 'bank' },
          { label: 'E-wallet', value: 'ewallet' },
        ]}
        onValueChange={(details) => {
          const next = details.value?.[0];
          if (isService(next)) onChange(next);
        }}
      />
    </Field>
  );
}
