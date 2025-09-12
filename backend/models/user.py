from datetime import datetime
from typing import Optional, Literal

from sqlmodel import Field, SQLModel, Column, Enum, Index

Role = Literal["OWNER", "EDITOR", "USER"]

class User(SQLModel, table=True):
    id: str = Field(primary_key=True, index=True)
    email: str = Field(index=True, unique=True)
    name: str
    role: Role = Field(default="USER", sa_column=Column(Enum("OWNER", "EDITOR", "USER", name="role_enum")))
    avatar: Optional[str] = None
    disabled: bool = False
    
    password: str
    password_salt: str
    created_at: datetime = Field(default_factory=datetime.timezone.utc, index=True)
    updated_at: datetime = Field(default_factory=datetime.timezone.utc, index=True)
