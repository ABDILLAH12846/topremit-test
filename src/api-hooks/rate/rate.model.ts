function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function parseRates(value: unknown): Record<string, number> {
  if (!isRecord(value) || value.result !== 'success' || !isRecord(value.rates)) {
    throw new Error('Invalid exchange rate response');
  }

  return Object.fromEntries(
    Object.entries(value.rates).filter(
      (entry): entry is [string, number] => typeof entry[1] === 'number',
    ),
  );
}
