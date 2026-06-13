from fastapi import Header, HTTPException, Depends
from app.config import settings

async def verify_internal_key(x_internal_key: str = Header(None)):
    if not x_internal_key or x_internal_key != settings.INTERNAL_SERVICE_KEY:
        raise HTTPException(status_code=401, detail="Unauthorized")
    return True
