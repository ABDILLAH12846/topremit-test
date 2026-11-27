import { isService, isSpeed } from '@/api-hooks/fee/fee.model';
import { delay } from '@/common/utils/delay';
import { getMockFee } from '@/server/mock/fees';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const service = params.get('service') ?? '';
  const speed = params.get('speed') ?? '';
  const amount = Number(params.get('amount'));

  if (!isService(service) || !isSpeed(speed) || !Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json({ message: 'Invalid fee parameters' }, { status: 400 });
  }

  await delay(300);
  return NextResponse.json({ fee: getMockFee(service, speed) });
}
