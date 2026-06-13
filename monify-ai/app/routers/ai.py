from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.middleware.auth import verify_internal_key
from app.services import anomaly, forecast, category_suggest, health_score
from app.schemas.responses import AnomalyResponse, ForecastResponse, SuggestResponse, HealthScoreResponse
from pydantic import BaseModel

router = APIRouter(prefix="/ai", dependencies=[Depends(verify_internal_key)])

class SuggestionRequest(BaseModel):
    description: str

@router.get("/anomalies", response_model=AnomalyResponse)
def get_anomalies(user_id: int = Query(...), db: Session = Depends(get_db)):
    try:
        return anomaly.detect_anomalies(db, user_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/forecast", response_model=ForecastResponse)
def get_forecast(user_id: int = Query(...), db: Session = Depends(get_db)):
    try:
        return forecast.get_forecast(db, user_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/suggest-category", response_model=SuggestResponse)
def suggest_category(request: SuggestionRequest, user_id: int = Query(...), db: Session = Depends(get_db)):
    try:
        return category_suggest.suggest_categories(db, user_id, request.description)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/health-score", response_model=HealthScoreResponse)
def get_health_score(user_id: int = Query(...), db: Session = Depends(get_db)):
    try:
        return health_score.get_health_score(db, user_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
