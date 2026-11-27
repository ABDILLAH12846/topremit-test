import type { Transaction } from '@/api-hooks/transaction/transaction.model';
import { delay } from '@/common/utils/delay';
import { isCreateTransactionInput } from '@/server/mock/validateTransaction';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);

  if (!isCreateTransactionInput(body)) {
    return NextResponse.json({ message: 'Invalid transaction payload' }, { status: 400 });
  }

  await delay(600 + Math.random() * 600);

  const transaction: Transaction = {
    ...body,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: 'processing',
  };

  return NextResponse.json(transaction);
}
