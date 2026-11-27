import { delay } from '@/common/utils/delay';
import { mockBanks } from '@/server/mock/banks';
import { NextResponse } from 'next/server';

export async function GET() {
  await delay(200);
  return NextResponse.json({ data: mockBanks });
}
