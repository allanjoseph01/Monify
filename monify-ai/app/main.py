from fastapi import FastAPI
from app.routers import ai
from app.config import settings

app = FastAPI(
    title="Monify AI Service",
    version="1.0.0",
    description="Internal ML service for Monify personal finance app"
)

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "monify-ai"}

app.include_router(ai.router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=settings.PORT, reload=True)
