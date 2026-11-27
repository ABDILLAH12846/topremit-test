'use client';

import type { TransactionStatus } from '@/api-hooks/transaction/transaction.model';
import { Badge } from '@chakra-ui/react';

export function StatusBadge({ status }: { status: TransactionStatus }) {
  return (
    <Badge colorPalette={status === 'completed' ? 'green' : 'blue'}>
      {status === 'completed' ? '✓ Completed' : '◷ Processing'}
    </Badge>
  );
}
