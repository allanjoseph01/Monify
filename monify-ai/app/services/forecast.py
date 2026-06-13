import pandas as pd
import numpy as np
from sqlalchemy.orm import Session
from sqlalchemy import text
from sklearn.linear_model import LinearRegression
from datetime import datetime, timedelta
from app.schemas.responses import ForecastResponse, CategoryForecast

def get_forecast(db: Session, user_id: int) -> ForecastResponse:
    query = text("""
        SELECT 
            fr."categoryId" as category_id,
            c.name as category_name,
            DATE_TRUNC('month', fr.date) as month,
            SUM(fr.amount) as total
        FROM financial_records fr
        JOIN categories c ON fr."categoryId" = c.id
        WHERE fr."createdById" = :user_id
            AND fr.type = 'EXPENSE'
            AND fr."deletedAt" IS NULL
            AND c."deletedAt" IS NULL
            AND fr.date >= NOW() - INTERVAL '6 months'
        GROUP BY fr."categoryId", c.name, DATE_TRUNC('month', fr.date)
        ORDER BY month ASC
    """)
    
    result = db.execute(query, {"user_id": user_id}).fetchall()
    
    now = datetime.now()
    next_month = (now.replace(day=28) + timedelta(days=4)).replace(day=1)
    forecast_month_str = next_month.strftime("%Y-%m")
    
    if not result:
        return ForecastResponse(
            user_id=user_id,
            forecast_month=forecast_month_str,
            total_predicted_expense=0.0,
            by_category=[]
        )

    df = pd.DataFrame(result, columns=['category_id', 'category_name', 'month', 'total'])
    df['total'] = df['total'].astype(float)
    df['month'] = pd.to_datetime(df['month'])
    
    by_category = []
    total_predicted = 0.0
    
    for (cat_id, cat_name), group in df.groupby(['category_id', 'category_name']):
        group = group.sort_values('month')
        
        # Last month actual
        last_month_actual = group['total'].iloc[-1]
        
        # Trend calculation
        trend = "stable"
        if len(group) >= 2:
            last = group['total'].iloc[-1]
            prev = group['total'].iloc[-2]
            if last > prev * 1.1:
                trend = "increasing"
            elif last < prev * 0.9:
                trend = "decreasing"
        
        # Prediction
        predicted_amount = 0.0
        if len(group) >= 3:
            # Linear Regression
            X = np.array(range(len(group))).reshape(-1, 1)
            y = group['total'].values
            model = LinearRegression()
            model.fit(X, y)
            predicted_amount = model.predict([[len(group)]])[0]
        else:
            # Simple Average
            predicted_amount = group['total'].mean()
            
        predicted_amount = max(0.0, float(predicted_amount))
        total_predicted += predicted_amount
        
        by_category.append(CategoryForecast(
            category_id=cat_id,
            category_name=cat_name,
            predicted_amount=predicted_amount,
            last_month_actual=float(last_month_actual),
            trend=trend
        ))
        
    return ForecastResponse(
        user_id=user_id,
        forecast_month=forecast_month_str,
        total_predicted_expense=float(total_predicted),
        by_category=by_category
    )
