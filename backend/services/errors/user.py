
from .base import BaseServiceError

class UserNotFoundError(BaseServiceError):
    pass

class UserPasswordError(BaseServiceError):
    pass

class UserLoginError(BaseServiceError):
    pass