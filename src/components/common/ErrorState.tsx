'use client';

import { Button, Flex, Text, VStack } from '@chakra-ui/react';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = 'Something went wrong. Please try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <Flex py="8" role="alert">
      <VStack gap="3" w="full">
        <Text color="red.600" textAlign="center">
          {message}
        </Text>
        {onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry}>
            Try again
          </Button>
        )}
      </VStack>
    </Flex>
  );
}
