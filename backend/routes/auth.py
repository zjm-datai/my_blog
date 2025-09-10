from fastapi import APIRouter, Depends, HTTPException, Request
from fastapi.security import OAuth2PasswordRequestForm
from sqlmodel import select
from sqlmodel.ext.asyncio.session import AsyncSession
from dependencies.db import db_session
from configs import config
from schemas.auth import LoginData, LoginResponse
from schemas.user import UserCreate, UserRead
from models.user import User
from services.user_service import UserService
from services.security import verify_password, create_access_token

from libs.helper import extract_remote_ip

from dependencies.services import AuthService, get_auth_service

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register", response_model=UserRead, status_code=201)
async def register(data: UserCreate, session: AsyncSession = Depends(db_session)):
    if not config.ALLOW_REGISTRATION:
        raise HTTPException(403, "Registration is disabled")
    svc = UserService(session)
    exists = await svc.get_by_email(data.email)
    if exists:
        raise HTTPException(409, "Email already exists")
    user = await svc.create_user(data, creator_role=None)
    return UserRead.model_validate(user, from_attributes=True)

@router.post("/login")
async def login(
    request: Request,
    login_data: LoginData,
    auth_service: AuthService = Depends(get_auth_service)
) -> LoginResponse:
    
    is_login_error_rate_limit = auth_service.is_login_error_rate_limit(login_data.email)
    if is_login_error_rate_limit:
        raise EmailPasswordLoginLimitError()
    
    try:
        user = auth_service.authenticate(
            login_data.email,
            login_data.password
        )
    except services.errors.user.UserLoginError:
        raise UserBannedError()
    except services.errors.user.UserPasswordError:
        auth_service.add_login_error_rate_limit(login_data.email)
        raise AuthenticationFailedError()
    except services.errors.user.UserNotFoundError:
        raise UserNotFound()

    token_pair = auth_service.login(user=user, ip_address=extract_remote_ip(request))
    auth_service.reset_login_error_rate_limit(login_data.email)
    
    return LoginResponse(
        access_token=token_pair.access_token,
        refresh_token=token_pair.refresh_token,
    )

