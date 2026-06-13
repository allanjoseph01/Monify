import pandas as pd
import numpy as np
from sqlalchemy.orm import Session
from sqlalchemy import text
from app.schemas.responses import HealthScoreResponse, HealthScoreBreakdown
from app.services.anomaly import detect_anomalies

def get_health_score(db: Session, user_id: int) -> HealthScoreResponse:
    # A. Savings Rate
    totals_query = text("""
        SELECT type, SUM(amount) as total
        FROM financial_records
        WHERE "createdById" = :user_id
            AND "deletedAt" IS NULL
            AND type IN ('INCOME', 'EXPENSE')
        GROUP BY type
    """)
    totals_res = db.execute(totals_query, {"user_id": user_id}).fetchall()
    totals = {row[0]: float(row[1]) for row in totals_res}
    
    income = totals.get('INCOME', 0.0)
    expense = totals.get('EXPENSE', 0.0)
    
    savings_rate_score = 0.0
    savings_rate = 0.0
    if income > 0:
        savings_rate = (income - expense) / income * 100
        if savings_rate >= 30: savings_rate_score = 40
        elif savings_rate >= 20: savings_rate_score = 30
        elif savings_rate >= 10: savings_rate_score = 20
        elif savings_rate >= 0: savings_rate_score = 10
        else: savings_rate_score = 0
        
    # B. Spending Consistency
    const_query = text("""
        SELECT DATE_TRUNC('month', date) as month, SUM(amount) as total
        FROM financial_records
        WHERE "createdById" = :user_id
            AND type = 'EXPENSE'
            AND "deletedAt" IS NULL
            AND date >= NOW() - INTERVAL '6 months'
        GROUP BY month
    """)
    const_res = db.execute(const_query, {"user_id": user_id}).fetchall()
    
    consistency_score = 12.0 # Neutral fallback
    spending_consistency = 0.0
    if len(const_res) >= 2:
        monthly_totals = [float(r[1]) for r in const_res]
        mean = np.mean(monthly_totals)
        std = np.std(monthly_totals)
        cv = std / mean if mean > 0 else 0
        spending_consistency = max(0, 100 - (cv * 100)) # Internal metric for display
        
        if cv < 0.1: consistency_score = 25
        elif cv < 0.25: consistency_score = 20
        elif cv < 0.5: consistency_score = 12
        else: consistency_score = 5
 
    # C. Anomaly Penalty
    anomaly_data = detect_anomalies(db, user_id)
    anomaly_penalty = float(anomaly_data.total_anomalies * 4)
    anomaly_score = max(0.0, 20.0 - anomaly_penalty)
    
    # D. Category Diversity
    div_query = text("""
        SELECT COUNT(DISTINCT "categoryId")
        FROM financial_records
        WHERE "createdById" = :user_id
            AND type = 'EXPENSE'
            AND "deletedAt" IS NULL
            AND date >= NOW() - INTERVAL '3 months'
    """)
    distinct_cats = db.execute(div_query, {"user_id": user_id}).scalar() or 0
    
    diversity_score = 0.0
    if distinct_cats >= 6: diversity_score = 15
    elif distinct_cats >= 4: diversity_score = 10
    elif distinct_cats >= 2: diversity_score = 6
    elif distinct_cats == 1: diversity_score = 3
    else: diversity_score = 0

    # Final Score
    total_score = savings_rate_score + consistency_score + anomaly_score + diversity_score
    
    # Grade
    grade = "Poor"
    if total_score >= 80: grade = "Excellent"
    elif total_score >= 60: grade = "Good"
    elif total_score >= 40: grade = "Fair"
    
    # Insight
    scores = {
        "savings": savings_rate_score,
        "consistency": consistency_score,
        "anomaly": anomaly_score,
        "diversity": diversity_score
    }
    lowest = min(scores, key=scores.get)
    
    insight = "Keep up the good work!"
    if lowest == "savings":
        insight = "Your savings rate is the main drag on your score — try to keep expenses below 70% of your income."
    elif lowest == "consistency":
        insight = "Your spending varies significantly month to month, which makes budgeting harder."
    elif lowest == "anomaly":
        insight = "You have several unusual transactions that may indicate overspending in certain areas."
    elif lowest == "diversity":
        insight = "Most of your spending is concentrated in very few categories."

    return HealthScoreResponse(
        user_id=user_id,
        score=float(total_score),
        grade=grade,
        breakdown=HealthScoreBreakdown(
            savings_rate=float(savings_rate_score),
            spending_consistency=float(consistency_score),
            anomaly_penalty=float(anomaly_penalty),
            category_diversity=float(diversity_score)
        ),
        insight=insight
    )
