export interface Member {
  id: string;
  name: string;
  createdAt: string;
}

export interface Contribution {
  id: string;
  memberId: string;
  month: string; // YYYY-MM format
  amount: number;
  paid: boolean;
  createdAt: string;
}

export interface MonthlyRecord {
  month: string;
  amount: number;
  contributions: Contribution[];
}
