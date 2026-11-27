import type { Bank } from '@/api-hooks/bank/bank.model';
import type { Service, Speed } from '@/api-hooks/fee/fee.model';
import { isService, isSpeed } from '@/api-hooks/fee/fee.model';

export type TransactionStatus = 'processing' | 'completed';

export interface RecipientDetails {
  bankId: string;
  bankName: string;
  accountNumber: string;
  fullName: string;
  purpose: string;
  email?: string;
  note?: string;
}

export interface Transaction {
  id: string;
  createdAt: string;
  status: TransactionStatus;
  countryCode: string;
  countryName: string;
  currency: string;
  sendAmount: number;
  receiveAmount: number;
  rate: number;
  fee: number;
  discount: number;
  total: number;
  service: Service;
  speed: Speed;
  payFromBank: Bank;
  recipient: RecipientDetails;
  voucherCode?: string;
  rating?: number;
}

export interface CreateTransactionInput {
  countryCode: string;
  countryName: string;
  currency: string;
  sendAmount: number;
  receiveAmount: number;
  rate: number;
  fee: number;
  discount: number;
  total: number;
  service: Service;
  speed: Speed;
  payFromBank: Bank;
  recipient: RecipientDetails;
  voucherCode?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function readString(value: unknown, field: string): string {
  if (typeof value !== 'string') throw new Error(`Invalid ${field}`);
  return value;
}

function readNumber(value: unknown, field: string): number {
  if (typeof value !== 'number') throw new Error(`Invalid ${field}`);
  return value;
}

function readBank(value: unknown): Bank {
  if (!isRecord(value)) throw new Error('Invalid payFromBank');
  const type = value.type;
  if (type !== 'bank' && type !== 'ewallet') throw new Error('Invalid bank type');
  return {
    id: readString(value.id, 'bank id'),
    name: readString(value.name, 'bank name'),
    type,
  };
}

function readRecipient(value: unknown): RecipientDetails {
  if (!isRecord(value)) throw new Error('Invalid recipient');
  const email = value.email;
  const note = value.note;
  return {
    bankId: readString(value.bankId, 'bankId'),
    bankName: readString(value.bankName, 'bankName'),
    accountNumber: readString(value.accountNumber, 'accountNumber'),
    fullName: readString(value.fullName, 'fullName'),
    purpose: readString(value.purpose, 'purpose'),
    ...(typeof email === 'string' ? { email } : {}),
    ...(typeof note === 'string' ? { note } : {}),
  };
}

export function parseTransaction(value: unknown): Transaction {
  if (!isRecord(value)) throw new Error('Invalid transaction response');

  const serviceValue = String(value.service);
  const speedValue = String(value.speed);
  const status = value.status;
  const rating = value.rating;
  const voucherCode = value.voucherCode;

  if (!isService(serviceValue) || !isSpeed(speedValue)) {
    throw new Error('Invalid transaction service or speed');
  }
  if (status !== 'processing' && status !== 'completed') {
    throw new Error('Invalid transaction status');
  }

  return {
    id: readString(value.id, 'id'),
    createdAt: readString(value.createdAt, 'createdAt'),
    status,
    countryCode: readString(value.countryCode, 'countryCode'),
    countryName: readString(value.countryName, 'countryName'),
    currency: readString(value.currency, 'currency'),
    sendAmount: readNumber(value.sendAmount, 'sendAmount'),
    receiveAmount: readNumber(value.receiveAmount, 'receiveAmount'),
    rate: readNumber(value.rate, 'rate'),
    fee: readNumber(value.fee, 'fee'),
    discount: readNumber(value.discount, 'discount'),
    total: readNumber(value.total, 'total'),
    service: serviceValue,
    speed: speedValue,
    payFromBank: readBank(value.payFromBank),
    recipient: readRecipient(value.recipient),
    ...(typeof voucherCode === 'string' ? { voucherCode } : {}),
    ...(typeof rating === 'number' ? { rating } : {}),
  };
}
