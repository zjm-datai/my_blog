import uuid
from typing import List, Optional, Tuple
from sqlmodel import select, or_
from sqlmodel.ext.asyncio.session import AsyncSession
from models.user import User
from schemas.user import UserCreate, UserUpdate
from services.security import get_password_hash

class UserService:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_by_email(self, email: str) -> Optional[User]:
        res = await self.session.exec(select(User).where(User.email == email))
        return res.first()

    async def create_user(self, data: UserCreate, creator_role: str | None = None) -> User:
        user = User(
            id=uuid.uuid4().hex,
            email=data.email,
            name=data.name,
            role=data.role if (creator_role == "OWNER" and data.role) else "USER",
            password_hash=get_password_hash(data.password),
        )
        self.session.add(user)
        await self.session.commit()
        await self.session.refresh(user)
        return user

    async def list_users(self, q: Optional[str], page: int, page_size: int) -> Tuple[List[User], int]:
        stmt = select(User)
        if q:
            like = f"%{q}%"
            stmt = stmt.where(or_(User.email.ilike(like), User.name.ilike(like)))
        total = (await self.session.exec(select(User))).count() if not q else (await self.session.exec(stmt)).count()
        items = (await self.session.exec(stmt.offset((page-1)*page_size).limit(page_size))).all()
        return items, total

    async def get(self, user_id: str) -> Optional[User]:
        return await self.session.get(User, user_id)

    async def update(self, user_id: str, data: UserUpdate, acting_user_role: str, acting_user_id: str) -> Optional[User]:
        user = await self.session.get(User, user_id)
        if not user:
            return None
        payload = data.model_dump(exclude_unset=True)
        if acting_user_role != "OWNER":
            payload.pop("role", None)
            payload.pop("disabled", None)
        if "password" in payload:
            if acting_user_id != user_id and acting_user_role != "OWNER":
                payload.pop("password", None)
            else:
                payload["password_hash"] = get_password_hash(payload.pop("password"))
        for k, v in payload.items():
            setattr(user, k, v)
        await self.session.commit()
        await self.session.refresh(user)
        return user

    async def delete(self, user_id: str) -> bool:
        user = await self.session.get(User, user_id)
        if not user:
            return False
        await self.session.delete(user)
        await self.session.commit()
        return True
