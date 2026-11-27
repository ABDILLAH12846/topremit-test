'use client';

import { STEPS } from '@/common/constant';
import { Box, Flex, Text } from '@chakra-ui/react';
import { usePathname } from 'next/navigation';

export function StepIndicator() {
  const pathname = usePathname();
  const currentIndex = STEPS.findIndex((step) => step.route === pathname);

  return (
    <Flex as="ol" gap="2" mb="6" aria-label="Transfer progress">
      {STEPS.map((step, index) => {
        const isCurrent = index === currentIndex;
        const isDone = currentIndex > index;
        return (
          <Box as="li" key={step.route} flex="1" aria-current={isCurrent ? 'step' : undefined}>
            <Box h="4px" bg={isDone || isCurrent ? 'teal.500' : 'gray.200'} rounded="full" />
            <Text mt="1" fontSize="xs" color={isCurrent ? 'teal.700' : 'fg.muted'}>
              {step.label}
            </Text>
          </Box>
        );
      })}
    </Flex>
  );
}
