from typing import List
from pydantic import Field
from pydantic_settings import SettingsConfigDict

from .redis_config import RedisConfig
from .log_config import LogConfig

class Config(
    LogConfig,
    RedisConfig
):
    DATABASE_URL: str = Field(default="sqlite:///./blog.db")
    DB_ECHO: bool = Field(default=False)
    DB_POOL_SIZE: int = Field(default=5)
    DB_MAX_OVERFLOW: int = Field(default=10)
    DB_POOL_TIMEOUT: int = Field(default=30)

    ALLOWED_ORIGINS: List[str] = Field(default_factory=lambda: ["*"])

    SECRET_KEY: str = Field(default="dev-secret-please-change")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = Field(default=60)
    ALLOW_REGISTRATION: bool = Field(default=True)

    OWNER_EMAIL: str = Field(default="owner@example.com")
    OWNER_PASSWORD: str = Field(default="ChangeMe123!")

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="allow",
    )
