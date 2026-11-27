'use client';

import { Button, Text, VStack } from '@chakra-ui/react';
import Link from 'next/link';

interface EmptyStateProps {
  message: string;
  actionLabel: string;
  actionHref: string;
}

export function EmptyState({ message, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <VStack gap="4" py="12" textAlign="center">
      <Text color="fg.muted">{message}</Text>
      <Button asChild colorPalette="teal">
        <Link href={actionHref}>{actionLabel}</Link>
      </Button>
    </VStack>
  );
}
