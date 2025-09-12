from pydantic import BaseModel, EmailStr, Field
from typing import Optional

class LoginData(BaseModel):
    # 必填字段
    email: EmailStr = Field(..., description="用户邮箱，用于登录验证")
    password: str = Field(..., min_length=8, description="登录密码，至少8个字符")
    
    # 可选字段
    remember_me: bool = Field(False, description="是否记住登录状态")
    invite_token: Optional[str] = Field(None, description="邀请注册的令牌，可选")
    language: str = Field("en-US", pattern=r'^[a-z]{2}-[A-Z]{2}$', description="语言代码，如zh-CN、en-US")


class LoginResponse(BaseModel):
    access_token: str
    refresh_token: str