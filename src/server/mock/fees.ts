import { getFeeAmount, type Service, type Speed } from '@/api-hooks/fee/fee.model';

export function getMockFee(service: Service, speed: Speed): number {
  return getFeeAmount(service, speed);
}
