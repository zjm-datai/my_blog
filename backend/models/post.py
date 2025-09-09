
from typing import Optional
from datetime import datetime
from sqlmodel import Field, SQLModel, Column, JSON

class Post(SQLModel, table=True):
    id: str = Field(primary_key=True, index=True)
    title: str = Field(index=True)
    tag: str = Field(index=True)
    excerpt: str
    author_name: str = Field(index=True)
    author_avatar: Optional[str] = None

    cover: Optional[str] = None
    featured: bool = Field(default=False, index=True)

    content_md: str = Field(default="")
    content_html: Optional[str] = None
    meta: Optional[dict] = Field(default=None, sa_column=Column(JSON))

    created_by: Optional[str] = Field(default=None, index=True)
    created_at: datetime = Field(default_factory=datetime.timezone.utc, index=True)
    updated_at: datetime = Field(default_factory=datetime.timezone.utc, index=True)