from typing import Optional, Literal
from datetime import datetime
from pydantic import BaseModel

Role = Literal["OWNER", "EDITOR", "USER"]

class UserBase(BaseModel):
    email: str
    name: str
    role: Role = "USER"
    avatar: Optional[str] = None
    disabled: bool = False

class UserCreate(BaseModel):
    email: str
    name: str
    password: str
    role: Optional[Role] = None

class UserUpdate(BaseModel):
    name: Optional[str] = None
    avatar: Optional[str] = None
    role: Optional[Role] = None
    disabled: Optional[bool] = None
    password: Optional[str] = None

class UserRead(UserBase):
    id: str
    created_at: datetime | None = None
    updated_at: datetime | None = None
