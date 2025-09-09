
from fastapi import APIRouter

from .auth import router as auth_router
from .health import router as health_router
from .media import router as media_router
from posts import router as posts_router
from users import router as users_router

# 创建主路由
main_router = APIRouter()

# 包含各个子路由
main_router.include_router(auth_router, prefix="/auth", tags=["认证"])
main_router.include_router(health_router, prefix="/health", tags=["健康检查"])
main_router.include_router(media_router, prefix="/media", tags=["媒体"])
main_router.include_router(posts_router, prefix="/posts", tags=["帖子"])
main_router.include_router(users_router, prefix="/users", tags=["用户"])