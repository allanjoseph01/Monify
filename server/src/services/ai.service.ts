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

export class AiService {
  private baseUrl = process.env.AI_SERVICE_URL || 'http://localhost:8001';
  private internalKey = process.env.INTERNAL_SERVICE_KEY || '';

  private async fetchFromAi<T>(path: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const headers = {
      ...options.headers,
      'x-internal-key': this.internalKey,
    };

    try {
      const response = await fetch(url, { ...options, headers });
      
      if (!response.ok) {
        throw new Error(`AI service returned an error: ${response.status}`);
      }
      
      return await response.json() as T;
    } catch (error: any) {
      if (error.message.startsWith('AI service returned an error:')) {
        throw error;
      }
      throw new Error('AI service is unavailable. Please try again later.');
    }
  }

  async getAnomalies(userId: number): Promise<AnomalyResponse> {
    return this.fetchFromAi<AnomalyResponse>(`/ai/anomalies?user_id=${userId}`);
  }

  async getForecast(userId: number): Promise<ForecastResponse> {
    return this.fetchFromAi<ForecastResponse>(`/ai/forecast?user_id=${userId}`);
  }

  async suggestCategory(userId: number, description: string): Promise<SuggestResponse> {
    return this.fetchFromAi<SuggestResponse>(`/ai/suggest-category?user_id=${userId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ description }),
    });
  }

  async getHealthScore(userId: number): Promise<HealthScoreResponse> {
    return this.fetchFromAi<HealthScoreResponse>(`/ai/health-score?user_id=${userId}`);
  }
}
