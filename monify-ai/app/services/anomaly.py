import pandas as pd
from sqlalchemy.orm import Session
from sqlalchemy import text
from app.schemas.responses import AnomalyResponse, AnomalyRecord

def detect_anomalies(db: Session, user_id: int) -> AnomalyResponse:
    query = text("""
        SELECT 
            fr.id,
            fr.amount,
            fr.description,
            fr.date,
            fr."categoryId" as category_id,
            c.name as category_name
        FROM financial_records fr
        JOIN categories c ON fr."categoryId" = c.id
        WHERE fr."createdById" = :user_id
            AND fr.type = 'EXPENSE'
            AND fr."deletedAt" IS NULL
            AND c."deletedAt" IS NULL
        ORDER BY fr.date DESC
    """)
    
    result = db.execute(query, {"user_id": user_id}).fetchall()
    
    if not result:
        return AnomalyResponse(user_id=user_id, total_anomalies=0, anomalies=[])

    df = pd.DataFrame(result, columns=['id', 'amount', 'description', 'date', 'category_id', 'category_name'])
    df['amount'] = df['amount'].astype(float)
    
    anomalies = []
    
    for category_id, group in df.groupby('category_id'):
        if len(group) < 2:
            continue
            
        mean = group['amount'].mean()
        std = group['amount'].std()
        category_name = group['category_name'].iloc[0]
        
        for _, row in group.iterrows():
            is_anomaly = False
            reason = ""
            
            # Z-score > 2 (if enough data for std)
            if len(group) >= 3 and std > 0:
                z_score = (row['amount'] - mean) / std
                if z_score > 2:
                    is_anomaly = True
                    deviation = ((row['amount'] - mean) / mean) * 100
                    reason = f"This expense is {deviation:.0f}% above your average spend of ₹{mean:.2f} in {category_name}"
            
            # Extreme outlier (amount > 3 * mean)
            if not is_anomaly and row['amount'] > 3 * mean:
                is_anomaly = True
                deviation = ((row['amount'] - mean) / mean) * 100
                reason = f"This expense is {deviation:.0f}% above your average spend of ₹{mean:.2f} in {category_name}"
            
            if is_anomaly:
                anomalies.append(AnomalyRecord(
                    id=row['id'],
                    amount=row['amount'],
                    description=row['description'],
                    date=row['date'],
                    category_name=category_name,
                    expected_avg=float(mean),
                    deviation_percent=float(((row['amount'] - mean) / mean) * 100),
                    reason=reason
                ))
    
    return AnomalyResponse(
        user_id=user_id,
        total_anomalies=len(anomalies),
        anomalies=anomalies
    )
