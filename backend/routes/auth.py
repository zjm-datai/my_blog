from fastapi import APIRouter, Depends, Request
from schemas.auth import LoginData, LoginResponse

from libs.helper import extract_remote_ip

import services
from dependencies.services import AuthService, get_auth_service

from .errors.auth import (
    EmailPasswordLoginLimitError,
    UserBannedError,
    AuthenticationFailedError,
    UserNotFound
)

router = APIRouter(prefix="/auth", tags=["auth"])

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
        user = await auth_service.authenticate(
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

    token_pair = await auth_service.login(user=user, ip_address=extract_remote_ip(request))
    auth_service.reset_login_error_rate_limit(login_data.email)
    
    return LoginResponse(
        access_token=token_pair.access_token,
        refresh_token=token_pair.refresh_token,
    )

