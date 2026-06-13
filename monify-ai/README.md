# Monify AI Service

A FastAPI-based microservice providing AI/ML-powered financial insights for the Monify app.

## Features
- **Anomaly Detection**: Identifies statistically unusual expenses using Z-score analysis.
- **Spending Forecast**: Predicts next month's spending per category using Linear Regression.
- **Smart Category Suggestion**: Text classification (Naive Bayes) to suggest categories based on transaction descriptions.
- **Financial Health Score**: Generates a 0-100 composite score based on savings rate, consistency, and spending patterns.

## Tech Stack
- Python 3.11+
- FastAPI
- SQLAlchemy (Raw SQL)
- Pandas & Scikit-learn
- PostgreSQL

## Setup

1. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Configure environment:
   ```bash
   cp .env.example .env
   # Edit .env with your DATABASE_URL and INTERNAL_SERVICE_KEY
   ```

4. Run the service:
   ```bash
   python -m app.main
   ```

The service runs on `http://localhost:8001` by default.

## Internal API
All routes require the `x-internal-key` header for authentication.
- `GET /health`
- `GET /ai/anomalies?user_id=1`
- `GET /ai/forecast?user_id=1`
- `POST /ai/suggest-category?user_id=1` (Body: `{"description": "..."}`)
- `GET /ai/health-score?user_id=1`
