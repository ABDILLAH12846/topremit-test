export interface Voucher {
  code: string;
  label: string;
  type: 'percentage' | 'fixed';
  value: number;
  maxDiscount: number;
  minSendAmount: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function parseVouchers(value: unknown): Voucher[] {
  if (!isRecord(value) || !Array.isArray(value.data)) return [];

  return value.data.filter(isRecord).flatMap((item) => {
    const { code, label, type, value: amount, maxDiscount, minSendAmount } = item;
    if (
      typeof code !== 'string' ||
      typeof label !== 'string' ||
      (type !== 'percentage' && type !== 'fixed') ||
      typeof amount !== 'number' ||
      typeof maxDiscount !== 'number' ||
      typeof minSendAmount !== 'number'
    ) {
      return [];
    }
    return [
      {
        code,
        label,
        type,
        value: amount,
        maxDiscount,
        minSendAmount,
      },
    ];
  });
}
