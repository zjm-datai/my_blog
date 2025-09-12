from fastapi import Depends
from sqlmodel.ext.asyncio.session import AsyncSession

from dependencies.database import db_session
from services.post_service import PostService
from services.user_service import UserService
from services.auth_service import AuthService

async def get_post_service(session: AsyncSession = Depends(db_session)) -> PostService:
    return PostService(session)

async def get_user_service(session: AsyncSession = Depends(db_session)) -> UserService:
    return UserService(session)

async def get_auth_service(session: AsyncSession = Depends(db_session)) -> AuthService:
    return AuthService(session)