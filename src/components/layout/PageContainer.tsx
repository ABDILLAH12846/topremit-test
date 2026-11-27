'use client';

import { Box } from '@chakra-ui/react';
import type { ReactNode } from 'react';

export function PageContainer({ children }: { children: ReactNode }) {
  return (
    <Box as="main" maxW="560px" mx="auto" px="4" py="6">
      {children}
    </Box>
  );
}
