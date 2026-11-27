import { delay } from '@/common/utils/delay';
import { NextResponse } from 'next/server';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const body: unknown = await request.json().catch(() => null);
  const rating = typeof body === 'object' && body !== null && 'rating' in body ? body.rating : null;

  if (!id || typeof rating !== 'number' || rating < 1 || rating > 5) {
    return NextResponse.json({ message: 'Invalid rating payload' }, { status: 400 });
  }

  await delay(300);
  return NextResponse.json({ id, rating });
}
