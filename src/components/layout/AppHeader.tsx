'use client';

import { ROUTES } from '@/common/routes';
import { Box, Flex, Link } from '@chakra-ui/react';
import NextLink from 'next/link';

export function AppHeader() {
  return (
    <Box as="header" borderBottomWidth="1px" bg="bg.panel">
      <Flex maxW="560px" mx="auto" px="4" h="56px" align="center" justify="space-between">
        <Link asChild fontWeight="bold" fontSize="lg" color="teal.600">
          <NextLink href={ROUTES.calculator}>Topremit</NextLink>
        </Link>
        <Link asChild fontSize="sm" color="fg.muted">
          <NextLink href={ROUTES.history}>History</NextLink>
        </Link>
      </Flex>
    </Box>
  );
}
