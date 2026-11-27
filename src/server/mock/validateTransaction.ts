import type { Bank } from '@/api-hooks/bank/bank.model';
import { isService, isSpeed } from '@/api-hooks/fee/fee.model';
import type {
  CreateTransactionInput,
  RecipientDetails,
} from '@/api-hooks/transaction/transaction.model';
import { AMOUNT_LIMITS } from '@/common/constant';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isAmount(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function isBank(value: unknown): value is Bank {
  return (
    isRecord(value) &&
    isText(value.id) &&
    isText(value.name) &&
    (value.type === 'bank' || value.type === 'ewallet')
  );
}

function isRecipient(value: unknown): value is RecipientDetails {
  return (
    isRecord(value) &&
    isText(value.bankId) &&
    isText(value.bankName) &&
    typeof value.accountNumber === 'string' &&
    /^\d{6,20}$/.test(value.accountNumber) &&
    isText(value.fullName) &&
    isText(value.purpose)
  );
}

export function isCreateTransactionInput(value: unknown): value is CreateTransactionInput {
  if (!isRecord(value)) return false;

  return (
    isText(value.countryCode) &&
    isText(value.countryName) &&
    isText(value.currency) &&
    isAmount(value.sendAmount) &&
    value.sendAmount >= AMOUNT_LIMITS.min &&
    value.sendAmount <= AMOUNT_LIMITS.max &&
    isAmount(value.receiveAmount) &&
    value.receiveAmount > 0 &&
    isAmount(value.rate) &&
    value.rate > 0 &&
    isAmount(value.fee) &&
    isAmount(value.discount) &&
    isAmount(value.total) &&
    isService(String(value.service)) &&
    isSpeed(String(value.speed)) &&
    isBank(value.payFromBank) &&
    isRecipient(value.recipient)
  );
}
