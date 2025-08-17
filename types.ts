export interface Transaction {
  id: string;
  amount: number;
  date: Date;
  description: string;
}

export interface Goal {
  amount: number;
  deadline: string; // Storing as YYYY-MM-DD string
}

export type ViewMode = 'month' | 'year';
