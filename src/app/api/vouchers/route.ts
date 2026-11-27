import { delay } from '@/common/utils/delay';
import { mockVouchers } from '@/server/mock/vouchers';
import { NextResponse } from 'next/server';

export async function GET() {
  await delay(200);
  return NextResponse.json({ data: mockVouchers });
}
