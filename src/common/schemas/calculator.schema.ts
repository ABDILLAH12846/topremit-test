import * as yup from 'yup';
import { AMOUNT_LIMITS } from '@/common/constant';

export const calculatorSchema = yup.object({
  sendAmount: yup
    .number()
    .transform((value, originalValue) =>
      originalValue === '' || originalValue === null ? undefined : value,
    )
    .typeError('Enter a valid amount')
    .required('Enter an amount')
    .min(AMOUNT_LIMITS.min, `Minimum is Rp ${AMOUNT_LIMITS.min.toLocaleString('id-ID')}`)
    .max(AMOUNT_LIMITS.max, `Maximum is Rp ${AMOUNT_LIMITS.max.toLocaleString('id-ID')}`),
  receiveAmount: yup
    .number()
    .transform((value, originalValue) =>
      originalValue === '' || originalValue === null ? undefined : value,
    )
    .typeError('Enter a valid amount')
    .required('Enter an amount')
    .moreThan(0, 'Enter an amount'),
});

export type CalculatorSchemaValues = yup.InferType<typeof calculatorSchema>;
