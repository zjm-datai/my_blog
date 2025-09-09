from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlmodel import select
from sqlmodel.ext.asyncio.session import AsyncSession
from dependencies.db import db_session
from configs import config
from schemas.user import UserCreate, UserRead
from models.user import User
from services.user_service import UserService
from services.security import verify_password, create_access_token

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register", response_model=UserRead, status_code=201)
async def register(data: UserCreate, session: AsyncSession = Depends(db_session)):
    if not config.ALLOW_REGISTRATION:
        raise HTTPException(403, "Registration is disabled")
    svc = UserService(session)
    exists = await svc.get_by_email(data.email)
    if exists:
        raise HTTPException(409, "Email already exists")
    user = await svc.create_user(data, creator_role=None)
    return UserRead.model_validate(user, from_attributes=True)

@router.post("/login")
async def login(form: OAuth2PasswordRequestForm = Depends(), session: AsyncSession = Depends(db_session)):
    res = await session.exec(select(User).where(User.email == form.username))
    user = res.first()
    if not user or not verify_password(form.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect email or password")
    if user.disabled:
        raise HTTPException(403, "User disabled")
    token = create_access_token(sub=user.id, role=user.role)
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {"id": user.id, "email": user.email, "name": user.name, "role": user.role}
    }
