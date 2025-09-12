


from fastapi import FastAPI

from routes import (
    auth_router,
    health_router,
    media_router,
    users_router,
    posts_router
)

def init_app(app: FastAPI):

    app.include_router(auth_router, prefix="/auth", tags=["认证"])
    app.include_router(health_router, prefix="/health", tags=["健康检查"])
    app.include_router(media_router, prefix="/media", tags=["媒体"])
    app.include_router(posts_router, prefix="/posts", tags=["帖子"])
    app.include_router(users_router, prefix="/users", tags=["用户"])