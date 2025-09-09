from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Query
from schemas.user import UserRead, UserCreate, UserUpdate
from models.user import User
from services.user_service import UserService
from services.security import get_current_user, require_roles
from dependencies.services import get_user_service

router = APIRouter(prefix="/users", tags=["users"])

@router.get("/me", response_model=UserRead)
async def me(current: User = Depends(get_current_user)):
    return UserRead.model_validate(current, from_attributes=True)

@router.post("", response_model=UserRead, status_code=201, dependencies=[Depends(require_roles("OWNER"))])
async def create_user(data: UserCreate, svc: UserService = Depends(get_user_service), current: User = Depends(get_current_user)):
    exists = await svc.get_by_email(data.email)
    if exists:
        raise HTTPException(409, "Email already exists")
    user = await svc.create_user(data, creator_role=current.role)
    return UserRead.model_validate(user, from_attributes=True)

@router.get("", response_model=List[UserRead], dependencies=[Depends(require_roles("OWNER"))])
async def list_users(q: Optional[str] = Query(None), page: int = 1, page_size: int = 20, svc: UserService = Depends(get_user_service)):
    items, _total = await svc.list_users(q, page, page_size)
    return [UserRead.model_validate(u, from_attributes=True) for u in items]

@router.get("/{user_id}", response_model=UserRead, dependencies=[Depends(require_roles("OWNER"))])
async def get_user(user_id: str, svc: UserService = Depends(get_user_service)):
    user = await svc.get(user_id)
    if not user:
        raise HTTPException(404, "User not found")
    return UserRead.model_validate(user, from_attributes=True)

@router.patch("/{user_id}", response_model=UserRead)
async def update_user(user_id: str, data: UserUpdate, svc: UserService = Depends(get_user_service), current: User = Depends(get_current_user)):
    if current.role != "OWNER" and current.id != user_id:
        raise HTTPException(403, "Insufficient permissions")
    user = await svc.update(user_id, data, acting_user_role=current.role, acting_user_id=current.id)
    if not user:
        raise HTTPException(404, "User not found")
    return UserRead.model_validate(user, from_attributes=True)

@router.delete("/{user_id}", status_code=204, dependencies=[Depends(require_roles("OWNER"))])
async def delete_user(user_id: str, svc: UserService = Depends(get_user_service)):
    ok = await svc.delete(user_id)
    if not ok:
        raise HTTPException(404, "User not found")
    return
