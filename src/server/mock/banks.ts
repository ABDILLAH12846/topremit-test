import type { Bank } from '@/api-hooks/bank/bank.model';

export const mockBanks: Bank[] = [
  { id: 'bca', name: 'BCA', type: 'bank' },
  { id: 'mandiri', name: 'Mandiri', type: 'bank' },
  { id: 'bni', name: 'BNI', type: 'bank' },
  { id: 'bri', name: 'BRI', type: 'bank' },
  { id: 'btn', name: 'BTN', type: 'bank' },
  { id: 'cimb', name: 'CIMB Niaga', type: 'bank' },
  { id: 'permata', name: 'Permata', type: 'bank' },
  { id: 'danamon', name: 'Danamon', type: 'bank' },
  { id: 'ocbc', name: 'OCBC', type: 'bank' },
  { id: 'uob', name: 'UOB', type: 'bank' },
  { id: 'jago', name: 'Jago', type: 'bank' },
  { id: 'seabank', name: 'SeaBank', type: 'bank' },
  { id: 'gopay', name: 'GoPay', type: 'ewallet' },
  { id: 'ovo', name: 'OVO', type: 'ewallet' },
  { id: 'dana', name: 'DANA', type: 'ewallet' },
  { id: 'shopeepay', name: 'ShopeePay', type: 'ewallet' },
  { id: 'linkaja', name: 'LinkAja', type: 'ewallet' },
  { id: 'gudangvoucher', name: 'Gudang Voucher', type: 'ewallet' },
];
