
import logging
from pathlib import Path

from fastapi import FastAPI

from alembic import command
from alembic.config import Config

from configs import config

from .ext_database import get_engine

logger = logging.getLogger(__name__)

ALEMBIC_DIR = Path(__file__).parent.parent / "alembic"

def _get_alembic_config() -> Config:
    """
    获取 alembic 的配置
    """
    alembic_config = Config()
    alembic_config.set_main_option("script_location", str(ALEMBIC_DIR))
    alembic_config.set_main_option("sqlalchemy.url", str(config.DATABASE_URL))
    return alembic_config

def init_app(app: FastAPI):

    try:

        engine = get_engine()
        alembic_config = _get_alembic_config()
        # 检查迁移历史
        command.check(alembic_config)     
        # 执行迁移
        command.upgrade(alembic_config, "head")

        logger.info("Database migrations completed successfully")
    except Exception as e:
        logger.error(f"Error running database migrations: {str(e)}", exc_info=True)
        raise