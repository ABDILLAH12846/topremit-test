import { useBanks } from '@/api-hooks/bank/bank.query';
import { ROUTES } from '@/common/routes';
import { recipientSchema, type RecipientSchemaValues } from '@/common/schemas/recipient.schema';
import { useTransferStore } from '@/stores/transfer.store';
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';

const FIELD_ORDER: Array<keyof RecipientSchemaValues> = [
  'bankId',
  'accountNumber',
  'fullName',
  'purpose',
  'email',
  'note',
];

export function useRecipientForm() {
  const router = useRouter();
  const recipient = useTransferStore((state) => state.recipient);
  const setRecipient = useTransferStore((state) => state.setRecipient);
  const banksQuery = useBanks();

  const form = useForm<RecipientSchemaValues>({
    resolver: yupResolver(recipientSchema),
    mode: 'onBlur',
    defaultValues: {
      bankId: recipient?.bankId ?? '',
      accountNumber: recipient?.accountNumber ?? '',
      fullName: recipient?.fullName ?? '',
      purpose: recipient?.purpose ?? '',
      email: recipient?.email ?? '',
      note: recipient?.note ?? '',
    },
  });

  const submit = form.handleSubmit(
    (values) => {
      const bank = (banksQuery.data ?? []).find((item) => item.id === values.bankId);
      if (!bank) return;
      setRecipient({
        bankId: bank.id,
        bankName: bank.name,
        accountNumber: values.accountNumber,
        fullName: values.fullName,
        purpose: values.purpose,
        ...(values.email ? { email: values.email } : {}),
        ...(values.note ? { note: values.note } : {}),
      });
      router.push(ROUTES.review);
    },
    (errors) => {
      const first = FIELD_ORDER.find((field) => errors[field]);
      if (first) form.setFocus(first);
    },
  );

  return { form, banksQuery, submit };
}
