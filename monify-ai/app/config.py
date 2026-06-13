from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str
    INTERNAL_SERVICE_KEY: str
    PORT: int = 8001

    class Config:
        env_file = ".env"

settings = Settings()
