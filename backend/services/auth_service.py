

import secrets

from datetime import UTC, timedelta, datetime
from typing import Optional

from pydantic import BaseModel

from sqlmodel import select
from sqlmodel.ext.asyncio.session import AsyncSession

from extensions.ext_redis import redis_fallback, redis_client
from models.user import User

from libs.password import compare_password
from libs.passport import PassportService

from .errors.user import (
    UserNotFoundError,
    UserPasswordError
)

from configs import config

class TokenPair(BaseModel):
    access_token: str
    refresh_token: str

class AuthService:

    LOGIN_MAX_ERROR_LIMITS = 5

    def __init__(self, session: AsyncSession):
        self.session = session

    async def authenticate(self, email: str, password: str) -> User:
        """authenticate user with email and password"""

        statement = select(User).where(User.email == email)
        result = await self.session.exec(statement)
        user = result.first()

        if not user:
            raise UserNotFoundError()
        
        if not compare_password(password, user.password, user.password_salt):
            raise UserPasswordError("Invalid email or password.")
        
    @staticmethod
    async def login(user: User, *, ip_address: Optional[str] = None) -> TokenPair:
        if ip_address:
            await AuthService.update_login_info(user=user, ip_address=ip_address)

        access_token = await AuthService.get_user_jwt_token(user=user)
        refresh_token = _generate_refresh_token()

        AuthService._store_refresh_token(refresh_token, user.id)

        return TokenPair(
            access_token=access_token,
            refresh_token=refresh_token
        )
    
    @staticmethod
    async def get_user_jwt_token(user: User) -> str:
        exp_dt = datetime.now(UTC) + timedelta(minutes=config.ACCESS_TOKEN_EXPIRE_MINUTES)
        exp = int(exp_dt.timestamp())
        payload = {
            "user_id": user.id,
            "exp": exp,
            "iss": config.EDITION,
            "sub": "Console API Passport",  
        }

        token: str = PassportService().issue(payload)
        return token
    
    @staticmethod
    @redis_fallback(default_return=None)
    def add_login_error_rate_limit(email: str) -> None:
        key = f"login_error_rate_limit:{email}"
        count = redis_client.get(key)
        if count is None:
            count = 0
        count = int(count) + 1
        redis_client.setex(key, config.LOGIN_LOCKOUT_DURATION, count)
    
    @staticmethod
    @redis_fallback(default_return=False)
    def is_login_error_rate_limit(email: str) -> bool:
        key = f"login_error_rate_limit:{email}"
        count = redis_client.get(key)
        if count is None:
            return False
        
        count = int(count)
        if count > AuthService.LOGIN_MAX_ERROR_LIMITS:
            return True
        
        return False
    
    @staticmethod
    @redis_fallback(default_return=None)
    def reset_login_error_rate_limit(email: str):
        key = f"login_error_rate_limit:{email}"
        redis_client.delete(key)
    
def _generate_refresh_token(length: int = 64):
    token = secrets.token_hex(length)
    return token