export interface Country {
  code: string;
  name: string;
  currency: string;
  flagUrl: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

const FLAG_BASE_URL = process.env.NEXT_PUBLIC_FLAG_BASE_URL ?? 'https://flagcdn.com/w40';

export function parseCountries(
  value: unknown,
  supportedCurrencies: ReadonlySet<string>,
  baseCurrency: string,
): Country[] {
  if (!isRecord(value) || !Array.isArray(value.data)) return [];

  const seen = new Set<string>();

  return value.data
    .filter(isRecord)
    .flatMap((item): Country[] => {
      const { name, currency, iso2 } = item;
      if (
        typeof name !== 'string' ||
        typeof currency !== 'string' ||
        typeof iso2 !== 'string' ||
        iso2.length !== 2 ||
        currency === baseCurrency ||
        !supportedCurrencies.has(currency)
      ) {
        return [];
      }

      const code = iso2.toUpperCase();
      if (seen.has(code)) return [];
      seen.add(code);

      return [
        {
          code,
          name,
          currency,
          flagUrl: `${FLAG_BASE_URL}/${iso2.toLowerCase()}.png`,
        },
      ];
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}
