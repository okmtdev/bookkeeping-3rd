export type AccountCategory = 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';

export interface Account {
  name: string;
  category: AccountCategory;
  description: string;
}

export interface JournalEntry {
  debitAccount: string;
  debitAmount: number;
  creditAccount: string;
  creditAmount: number;
}

export interface Question {
  id: string;
  category: QuestionCategory;
  difficulty: Difficulty;
  question: string;
  answers: JournalEntry[];
  explanation: string;
  tips: string;
}

export type QuestionCategory =
  | 'merchandise'
  | 'fixed-assets'
  | 'closing'
  | 'cash-and-deposits'
  | 'receivables-payables'
  | 'taxes'
  | 'capital';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface UserAnswer {
  questionId: string;
  userEntries: JournalEntry[];
  isCorrect: boolean;
  timestamp: number;
}

// Per-question best result: once correct, stays correct
export interface QuestionResult {
  questionId: string;
  isCorrect: boolean;
  lastAttemptTimestamp: number;
}

export interface AnalyticsData {
  // Per-question best results (key: questionId)
  questionResults: Record<string, QuestionResult>;
  // Recent answer history (for timeline display only, not for stats)
  recentResults: UserAnswer[];
}

export const CATEGORY_LABELS: Record<QuestionCategory, string> = {
  'merchandise': '商品売買',
  'fixed-assets': '固定資産',
  'closing': '決算整理',
  'cash-and-deposits': '現金・預金',
  'receivables-payables': '債権・債務',
  'taxes': '税金',
  'capital': '資本',
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: '初級',
  medium: '中級',
  hard: '上級',
};

export const ACCOUNT_CATEGORY_LABELS: Record<AccountCategory, string> = {
  asset: '資産',
  liability: '負債',
  equity: '純資産',
  revenue: '収益',
  expense: '費用',
};

export const ACCOUNT_CATEGORY_COLORS: Record<AccountCategory, { bg: string; text: string; border: string }> = {
  asset: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-400' },
  liability: { bg: 'bg-pink-100', text: 'text-pink-800', border: 'border-pink-400' },
  equity: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-400' },
  revenue: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-400' },
  expense: { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-400' },
};
