
from typing import List, Optional, Tuple
from sqlmodel import select
from sqlalchemy import func
from sqlmodel.ext.asyncio.session import AsyncSession
from datetime import datetime

from models.post import Post
from models.user import User
from schemas.post import PostCreate, PostUpdate

class PostService:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def list_posts(
        self,
        tag: Optional[str],
        featured: Optional[bool],
        q: Optional[str],
        sort: str,
        page: int,
        page_size: int,
    ) -> Tuple[List[Post], int]:
        stmt = select(Post)
        if tag:
            stmt = stmt.where(Post.tag==tag)
        if featured is not None:
            stmt = stmt.where(Post.featured==featured)
        if q:
            like = f"%{q}%"
            stmt = stmt.where((Post.title.ilike(like)) | (Post.excerpt.ilike(like)) | (Post.author_name.ilike(like)))
        stmt = stmt.order_by(Post.date.asc() if sort == "date" else Post.date.desc())
        items = (await self.session.exec(stmt.offset((page-1)*page_size).limit(page_size))).all()
        total = (await self.session.exec(select(func.count(Post.id)))).one()
        return items, total
    
    async def get_post(self, post_id: str) -> Optional[Post]:
        return await self.session.get(Post, post_id)
    
    async def create_post(self, data: PostCreate, user: User) -> Post:
        post = Post(**data.model_dump())
        post.created_by = user.id
        post.created_at = datetime.timezone.utc()
        post.updated_at = datetime.timezone.utc()
        self.session.add(post)
        await self.session.commit()
        await self.session.refresh(post)
        return post

    async def update_post(
        self, 
        post_id: str, 
        data: PostUpdate, 
        user: User
    ) -> Optional[Post]:
        post = await self.session.get(Post, post_id)
        if not post:
            return None
        if user.role not in ("OWNER", "EDITOR") and post.created_by != user.id:
            return None
        for k, v in data.model_dump(exclude_unset=True).items():
            setattr(post, k, v)
        post.updated_at = datetime.timezone.utc()
        await self.session.commit()
        await self.session.refresh(post)
        return post

    async def delete_post(
        self, 
        post_id: str, 
        user: User
    ) -> bool:
        post = await self.session.get(Post, post_id)
        if not post:
            return False
        if user.role not in ("OWNER", "EDITOR") and post.created_by != user.id:
            return False
        await self.session.delete(post)
        await self.session.commit()
        return True