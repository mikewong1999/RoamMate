export type TabType = 'schedule' | 'bookings' | 'expense' | 'journal' | 'planning' | 'members';

export interface Trip {
  id: string;
  name: string;
  city: string; // 👈 新增這個：目的地城市
  startDate: string;
  endDate: string;
  createdAt: any;
}