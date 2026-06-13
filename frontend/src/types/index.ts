export type RoleCode = 'ADMIN' | 'USER';
export type TransactionType = 'INCOME' | 'EXPENSE' | 'TRANSFER';

export interface User {
  id: number;
  name: string;
  email: string;
  status: boolean;
  verified: boolean;
  roles: { id: number; code: RoleCode; status: boolean }[];
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  color?: string;
  icon?: string;
  createdAt: string;
}

export interface FinancialRecord {
  id: string;
  amount: number;
  type: TransactionType;
  date: string;
  description: string;
  notes?: string;
  category: Category;
  createdBy: { id: number; name: string };
  createdAt: string;
}

export interface DashboardSummary {
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
}

export interface TrendDataPoint {
  month: string;
  income: number;
  expense: number;
}

export interface CategoryTotal {
  categoryId: string;
  categoryName: string;
  color?: string;
  icon?: string;
  total: number;
}

// AI types
export interface AnomalyRecord {
  id: string;
  amount: number;
  description: string;
  date: string;
  category_name: string;
  expected_avg: number;
  deviation_percent: number;
  reason: string;
}

export interface AnomalyResponse {
  user_id: number;
  total_anomalies: number;
  anomalies: AnomalyRecord[];
}

export interface CategoryForecast {
  category_id: string;
  category_name: string;
  predicted_amount: number;
  last_month_actual: number;
  trend: 'increasing' | 'decreasing' | 'stable';
}

export interface ForecastResponse {
  user_id: number;
  forecast_month: string;
  total_predicted_expense: number;
  by_category: CategoryForecast[];
}

export interface CategorySuggestion {
  category_id: string;
  category_name: string;
  confidence: number;
  color: string | null;
  icon: string | null;
}

export interface SuggestResponse {
  description: string;
  suggestions: CategorySuggestion[];
}

export interface HealthScoreBreakdown {
  savings_rate: number;
  spending_consistency: number;
  anomaly_penalty: number;
  category_diversity: number;
}

export interface HealthScoreResponse {
  user_id: number;
  score: number;
  grade: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  breakdown: HealthScoreBreakdown;
  insight: string;
}
