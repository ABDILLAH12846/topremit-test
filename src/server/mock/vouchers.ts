import type { Voucher } from '@/api-hooks/voucher/voucher.model';

export const mockVouchers: Voucher[] = [
  {
    code: 'HEMAT10',
    label: '10% off up to Rp 50.000',
    type: 'percentage',
    value: 10,
    maxDiscount: 50_000,
    minSendAmount: 500_000,
  },
  {
    code: 'FLAT25',
    label: 'Rp 25.000 off',
    type: 'fixed',
    value: 25_000,
    maxDiscount: 25_000,
    minSendAmount: 250_000,
  },
  {
    code: 'BARU50',
    label: 'Rp 50.000 off for your first transfer',
    type: 'fixed',
    value: 50_000,
    maxDiscount: 50_000,
    minSendAmount: 1_000_000,
  },
];
