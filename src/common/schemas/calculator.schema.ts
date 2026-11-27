import type { Country } from '@/api-hooks/country/country.model';
import type { Service, Speed } from '@/api-hooks/fee/fee.model';
import { AMOUNT_LIMITS } from '@/common/constant';
import * as yup from 'yup';

function toNumber(value: unknown, originalValue: unknown): unknown {
  return originalValue === '' || originalValue === null ? undefined : value;
}

export const calculatorSchema = yup.object({
  country: yup.mixed<Country>().nullable().default(null),
  sendAmount: yup
    .number()
    .transform(toNumber)
    .notRequired()
    .test('required', 'Enter an amount', (value) => value !== undefined)
    .min(AMOUNT_LIMITS.min, `Minimum is Rp ${AMOUNT_LIMITS.min.toLocaleString('id-ID')}`)
    .max(AMOUNT_LIMITS.max, `Maximum is Rp ${AMOUNT_LIMITS.max.toLocaleString('id-ID')}`),
  receiveAmount: yup
    .number()
    .transform(toNumber)
    .notRequired()
    .test('required', 'Enter an amount', (value) => value !== undefined)
    .moreThan(0, 'Enter an amount'),
  service: yup.mixed<Service>().oneOf(['bank', 'ewallet']).default('bank'),
  speed: yup.mixed<Speed>().oneOf(['regular', 'instant']).default('regular'),
});

export type CalculatorFormValues = yup.InferType<typeof calculatorSchema>;
