
export interface LogEntry {
  timestamp: string;
  user: string;
  operationType: 'Transaction' | 'Stock transfer' | 'Submit' | 'Other';
  isReserve: boolean;
  quantity: number;
  itemName: string;
  category: string;
  unit: string;
  rawText: string;
  language: 'English' | 'Ukrainian' | 'Russian';
}

export interface AnalysisSummary {
  totalEntries: number;
  topUsers: { name: string; count: number }[];
  itemFrequency: { name: string; total: number }[];
  reserveVsPublic: { type: string; value: number }[];
}
