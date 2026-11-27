'use client';

import { Flex, Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';

interface SummaryRowProps {
  label: string;
  value: ReactNode;
  strong?: boolean;
  color?: string;
}

export function SummaryRow({ label, value, strong, color }: SummaryRowProps) {
  return (
    <Flex justify="space-between" gap="4" py="1" align="baseline">
      <Text color="fg.muted" fontSize="sm">
        {label}
      </Text>
      <Text fontWeight={strong ? 'semibold' : 'normal'} color={color} textAlign="right">
        {value}
      </Text>
    </Flex>
  );
}
