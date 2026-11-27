'use client';

import { Flex, Spinner, Text } from '@chakra-ui/react';

export function LoadingState({ label = 'Loading…' }: { label?: string }) {
  return (
    <Flex align="center" justify="center" gap="3" py="10" role="status">
      <Spinner size="sm" />
      <Text color="fg.muted">{label}</Text>
    </Flex>
  );
}
