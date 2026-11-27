export type Service = 'bank' | 'ewallet';
export type Speed = 'instant' | 'regular';

export interface FeeParams {
  amount: number;
  service: Service;
  speed: Speed;
}

const FEES: Record<Service, Record<Speed, number>> = {
  bank: { regular: 6500, instant: 15000 },
  ewallet: { regular: 4000, instant: 9000 },
};

export function getFeeAmount(service: Service, speed: Speed): number {
  return FEES[service][speed];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function parseFee(value: unknown): number {
  if (!isRecord(value) || typeof value.fee !== 'number') {
    throw new Error('Invalid fee response');
  }
  return value.fee;
}

export function isService(value: unknown): value is Service {
  return value === 'bank' || value === 'ewallet';
}

export function isSpeed(value: unknown): value is Speed {
  return value === 'instant' || value === 'regular';
}
