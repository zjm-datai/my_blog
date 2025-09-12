from fastapi import HTTPException, status

class EmailPasswordLoginLimitError(HTTPException):
    """登录尝试次数过多被限制时抛出的异常"""
    def __init__(self):
        super().__init__(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="登录尝试次数过多，请稍后再试",
            headers={"WWW-Authenticate": "Bearer"}
        )

class UserBannedError(HTTPException):
    """用户被封禁时抛出的异常"""
    def __init__(self):
        super().__init__(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="该账号已被封禁，请联系管理员",
            headers={"WWW-Authenticate": "Bearer"}
        )

class AuthenticationFailedError(HTTPException):
    """身份验证失败时抛出的异常（密码错误）"""
    def __init__(self):
        super().__init__(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="邮箱或密码不正确",
            headers={"WWW-Authenticate": "Bearer"}
        )

class UserNotFound(HTTPException):
    """用户不存在时抛出的异常"""
    def __init__(self):
        super().__init__(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="未找到该用户",
            headers={"WWW-Authenticate": "Bearer"}
        )