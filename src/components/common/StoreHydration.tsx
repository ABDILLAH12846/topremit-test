'use client';

import { useHistoryStore } from '@/stores/history.store';
import { useTransferStore } from '@/stores/transfer.store';
import { useEffect } from 'react';

export function StoreHydration() {
  useEffect(() => {
    let active = true;

    void Promise.all([
      useTransferStore.persist.rehydrate(),
      useHistoryStore.persist.rehydrate(),
    ]).then(() => {
      if (!active) return;
      useTransferStore.getState().setHasHydrated(true);
      useHistoryStore.getState().setHasHydrated(true);
    });

    return () => {
      active = false;
    };
  }, []);

  return null;
}
