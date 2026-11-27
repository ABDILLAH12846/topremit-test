export interface Bank {
  id: string;
  name: string;
  type: 'bank' | 'ewallet';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function parseBanks(value: unknown): Bank[] {
  if (!isRecord(value) || !Array.isArray(value.data)) return [];

  return value.data.filter(isRecord).flatMap((item): Bank[] => {
    const { id, name, type } = item;
    if (typeof id !== 'string' || typeof name !== 'string') return [];
    if (type !== 'bank' && type !== 'ewallet') return [];
    return [{ id, name, type }];
  });
}
