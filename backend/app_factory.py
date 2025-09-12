import time
import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI

from configs import config


logger = logging.getLogger(__name__)

def create_fastapi_app_with_configs(lifespan) -> FastAPI:
    """
    创建基础 FastAPI 应用并加载配置
    """

    app = FastAPI(
        title="zjm-blog",
        description="zjm-blog",
        version="0.1.0",
        lifespan=lifespan,
    )
    app.state.config = config
    return app

@asynccontextmanager
async def all_extensions(app: FastAPI):
    # 应用启动时执行
    start_time = time.perf_counter()
    
    # 初始化扩展
    await initialize_all_extensions(app)
    
    end_time = time.perf_counter()
    if config.DEBUG:
        logger.info("Application started (%s ms)", round((end_time - start_time) * 1000, 2))
    
    yield  # 应用运行中
    
    # 应用关闭时执行
    await shutdown_all_extensions(app)
    if config.DEBUG:
        logger.info("Application shutdown")

async def initialize_all_extensions(app: FastAPI):
    from extensions import (
        ext_log,
        ext_database,
        ext_redis
    )

    extensions = [
        ext_log,
        ext_database,
        ext_redis
    ]

    for ext in extensions:
        short_name = ext.__name__.split(".")[-1]
        is_enabled = ext.is_enabled() if hasattr(ext, "is_enabled") else True
        if not is_enabled:
            if config.DEBUG:
                logger.info("Skipped %s", short_name)
            continue

        start_time = time.perf_counter()
        # 处理异步初始化
        if hasattr(ext.init_app, '__await__'):
            await ext.init_app(app)
        else:
            ext.init_app(app)
        end_time = time.perf_counter()
        if config.DEBUG:
            logger.info("Loaded %s (%s ms)", short_name, round((end_time - start_time) * 1000, 2))

async def shutdown_all_extensions(app: FastAPI):
    """关闭扩展，释放资源"""
    from extensions import (
        ext_log,
        ext_database,
        ext_redis
    )

    # 按与初始化相反的顺序关闭
    extensions = [
        ext_redis,
        ext_database,
        ext_log,
    ]

    for ext in extensions:
        short_name = ext.__name__.split(".")[-1]
        if hasattr(ext, 'shutdown'):
            start_time = time.perf_counter()
            # 处理异步关闭
            if hasattr(ext.shutdown, '__await__'):
                await ext.shutdown(app)
            else:
                ext.shutdown(app)
            end_time = time.perf_counter()
            if config.DEBUG:
                logger.info("Shutdown %s (%s ms)", short_name, round((end_time - start_time) * 1000, 2))

def create_app() -> FastAPI:

    app = FastAPI(
        title="zjm-blog",
        description="zjm-blog",
        version="0.1.0",
        lifespan=all_extensions,
    )
    return app

def create_migration_app() -> FastAPI:

    app = FastAPI(
        title="zjm-blog",
        description="zjm-blog",
        version="0.1.0",
        lifespan=migration_extensions,
    )

    return app