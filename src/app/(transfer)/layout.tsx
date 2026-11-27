import { StepIndicator } from '@/components/layout/StepIndicator';
import { Box } from '@chakra-ui/react';
import type { ReactNode } from 'react';

export default function TransferLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Box maxW="560px" mx="auto" px="4" pt="6">
        <StepIndicator />
      </Box>
      {children}
    </>
  );
}
