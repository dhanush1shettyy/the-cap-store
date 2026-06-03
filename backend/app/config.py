from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    DATABASE_URL: str = "sqlite:///./capstore.db"
    SECRET_KEY: str = "supersecretkeyforcapstorestreetwearvibes"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    ENVIRONMENT: str = "dev"

    class Config:
        env_file = ".env"
        extra = "ignore"

settings = Settings()
