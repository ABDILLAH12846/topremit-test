'use client';

import { StoreHydration } from '@/components/common/StoreHydration';
import { Provider } from '@/components/ui/provider';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { useState } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { retry: 1, refetchOnWindowFocus: false },
          mutations: { retry: 0 },
        },
      }),
  );

  return (
    <Provider>
      <QueryClientProvider client={queryClient}>
        <StoreHydration />
        {children}
      </QueryClientProvider>
    </Provider>
  );
}
