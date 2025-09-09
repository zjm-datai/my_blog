from typing import Optional, Literal
from datetime import datetime
from pydantic import BaseModel, Field as PydField

Tag = Literal["文章", "随笔", "教程"]

class PostBase(BaseModel):
    title: str
    tag: Tag
    excerpt: str
    author_name: str
    author_avatar: Optional[str] = None
    date: Optional[datetime] = None
    cover: Optional[str] = None
    featured: bool = False
    content_md: str = ""
    content_html: Optional[str] = None
    meta: Optional[dict] = None

class PostCreate(PostBase):
    id: str = PydField(description="与你前端 demo 对齐，如 p1/p2...")

class PostUpdate(BaseModel):
    title: Optional[str] = None
    tag: Optional[Tag] = None
    excerpt: Optional[str] = None
    author_name: Optional[str] = None
    author_avatar: Optional[str] = None
    date: Optional[datetime] = None
    cover: Optional[str] = None
    featured: Optional[bool] = None
    content_md: Optional[str] = None
    content_html: Optional[str] = None
    meta: Optional[dict] = None

class PostRead(PostBase):
    id: str
    created_by: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
