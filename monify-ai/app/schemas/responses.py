from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class AnomalyRecord(BaseModel):
    id: str
    amount: float
    description: str
    date: datetime
    category_name: str
    expected_avg: float
    deviation_percent: float
    reason: str

class AnomalyResponse(BaseModel):
    user_id: int
    total_anomalies: int
    anomalies: list[AnomalyRecord]

class CategoryForecast(BaseModel):
    category_id: str
    category_name: str
    predicted_amount: float
    last_month_actual: float
    trend: str  # "increasing", "decreasing", "stable"

class ForecastResponse(BaseModel):
    user_id: int
    forecast_month: str  # e.g. "2025-08"
    total_predicted_expense: float
    by_category: list[CategoryForecast]

class CategorySuggestion(BaseModel):
    category_id: str
    category_name: str
    confidence: float  # 0.0 to 1.0
    color: Optional[str]
    icon: Optional[str]

class SuggestResponse(BaseModel):
    description: str
    suggestions: list[CategorySuggestion]  # top 3, sorted by confidence desc

class HealthScoreBreakdown(BaseModel):
    savings_rate: float          # % of income saved
    spending_consistency: float  # 0-100, higher = more consistent
    anomaly_penalty: float       # deduction based on anomaly count
    category_diversity: float    # 0-100 based on category spread

class HealthScoreResponse(BaseModel):
    user_id: int
    score: float              # final score 0-100
    grade: str                # "Excellent", "Good", "Fair", "Poor"
    breakdown: HealthScoreBreakdown
    insight: str              # one plain-English sentence summarizing the score
