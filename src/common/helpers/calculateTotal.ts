import type { Voucher } from '@/api-hooks/voucher/voucher.model';

export function calculateVoucherDiscount(
  voucher: Voucher | null,
  sendAmount: number,
  fee: number,
): number {
  if (!voucher || sendAmount < voucher.minSendAmount) return 0;

  const raw = voucher.type === 'percentage' ? (sendAmount * voucher.value) / 100 : voucher.value;
  const capped = Math.min(raw, voucher.maxDiscount ?? raw);

  return Math.min(Math.round(capped), sendAmount + fee);
}

export function calculateTotal(sendAmount: number, fee: number, discount = 0): number {
  return Math.max(0, sendAmount + fee - discount);
}
