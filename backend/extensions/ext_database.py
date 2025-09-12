import re
import logging
from typing import Optional

from fastapi import FastAPI
from sqlalchemy.ext.asyncio import AsyncEngine, create_async_engine
from sqlmodel.ext.asyncio.session import AsyncSession

from configs import config

logger = logging.getLogger(__name__)

_engine: Optional[AsyncEngine] = None

def get_engine() -> AsyncEngine:
    if _engine is None:
        raise RuntimeError("DB engine not initialized. Call init_db first.")
    return _engine

async def get_session():
    async with AsyncSession(get_engine()) as session:
        yield session

def init_db(db_url: str | None = None):
    global _engine

    if _engine is not None:
        return
    
    db_url = db_url or config.DATABASE_URL
    connect_args = {}

    if db_url.startswith("sqlite://"):
        connect_args = {"check_same_thread": False}
        db_url = re.sub(r"^sqlite://", "sqlite+aiosqlite://", db_url)
    elif db_url.startswith("postgresql://"):
        db_url = re.sub(r"^postgresql://", "postgresql+asyncpg://", db_url)
    elif db_url.startswith("mysql://"):
        db_url = re.sub(r"^mysql://", "mysql+asyncmy://", db_url)
    else:
        raise Exception(f"Unsupported database URL: {db_url}")
    
    _engine = create_async_engine(
        db_url,
        echo=config.DB_ECHO,
        pool_size=config.DB_POOL_SIZE,
        max_overflow=config.DB_MAX_OVERFLOW,
        pool_timeout=config.DB_POOL_TIMEOUT,
        connect_args=connect_args,
    )

def init_app(app: FastAPI):

    init_db(config.DATABASE_URL)