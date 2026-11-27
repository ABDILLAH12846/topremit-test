const DECIMAL_SEPARATOR = ',';

export function parseAmountInput(raw: string, decimals: number): number | null {
  const withoutThousands = raw.replace(/\./g, '');
  const cleaned =
    decimals === 0 ? withoutThousands.replace(/\D/g, '') : withoutThousands.replace(/[^\d,]/g, '');

  const parts = cleaned.split(DECIMAL_SEPARATOR);
  const integer = (parts[0] ?? '').replace(/^0+(?=\d)/, '');
  const fraction = (parts[1] ?? '').slice(0, decimals);

  if (integer.length === 0) return null;

  const value = Number(`${integer}${fraction.length ? `.${fraction}` : ''}`);
  return Number.isFinite(value) ? value : null;
}

export function formatAmountInput(value: number | null, decimals: number): string {
  if (value === null) return '';
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function toEditingText(value: number | null, decimals: number): string {
  if (value === null) return '';
  return decimals === 0
    ? String(Math.round(value))
    : String(Number(value.toFixed(decimals))).replace('.', DECIMAL_SEPARATOR);
}
