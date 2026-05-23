import os
from dotenv import load_dotenv
from pydantic_settings import BaseSettings

# Load environment variables from .env file
load_dotenv()

class Settings(BaseSettings):
    # JWT settings
    ACCESS_SECRET: str = os.getenv("ACCESS_SECRET", "")
    REFRESH_SECRET: str = os.getenv("REFRESH_SECRET", "")

    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()