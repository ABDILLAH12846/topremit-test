import * as yup from 'yup';
import { NOTE_MAX_LENGTH } from '@/common/constant';

export const recipientSchema = yup.object({
  bankId: yup.string().required('Select a bank'),
  accountNumber: yup
    .string()
    .required('Enter the account number')
    .matches(/^\d+$/, 'Use numbers only')
    .min(6, 'At least 6 digits')
    .max(20, 'At most 20 digits'),
  fullName: yup
    .string()
    .trim()
    .required('Enter the recipient name')
    .min(2, 'At least 2 characters')
    .max(80, 'At most 80 characters'),
  purpose: yup.string().required('Select a transfer purpose'),
  email: yup
    .string()
    .trim()
    .notRequired()
    .test(
      'email',
      'Enter a valid email',
      (value) => !value || yup.string().email().isValidSync(value),
    ),
  note: yup.string().max(NOTE_MAX_LENGTH, `At most ${NOTE_MAX_LENGTH} characters`),
});

export type RecipientSchemaValues = yup.InferType<typeof recipientSchema>;
