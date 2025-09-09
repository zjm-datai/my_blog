from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Query
from schemas.post import PostRead, PostCreate, PostUpdate
from models.user import User
from services.post_service import PostService
from services.security import get_current_user
from dependencies.services import get_post_service

router = APIRouter(prefix="/posts", tags=["posts"])

@router.get("", response_model=List[PostRead])
async def api_list_posts(
    tag: Optional[str] = Query(None),
    featured: Optional[bool] = Query(None),
    q: Optional[str] = Query(None),
    sort: str = Query("-date", pattern="^-?date$"),
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    service: PostService = Depends(get_post_service),
):
    items, _total = await service.list_posts(tag, featured, q, sort, page, page_size)
    return [PostRead.model_validate(i, from_attributes=True) for i in items]

@router.get("/{post_id}", response_model=PostRead)
async def api_get_post(post_id: str, service: PostService = Depends(get_post_service)):
    post = await service.get_post(post_id)
    if not post:
        raise HTTPException(404, "Post not found")
    return PostRead.model_validate(post, from_attributes=True)

@router.post("", response_model=PostRead, status_code=201)
async def api_create_post(
    data: PostCreate,
    service: PostService = Depends(get_post_service),
    current: User = Depends(get_current_user),
):
    if current.role not in ("OWNER", "EDITOR"):
        raise HTTPException(403, "Insufficient permissions")
    post = await service.create_post(data, current)
    return PostRead.model_validate(post, from_attributes=True)

@router.patch("/{post_id}", response_model=PostRead)
async def api_update_post(
    post_id: str,
    data: PostUpdate,
    service: PostService = Depends(get_post_service),
    current: User = Depends(get_current_user),
):
    post = await service.update_post(post_id, data, current)
    if not post:
        raise HTTPException(403, "Forbidden or not found")
    return PostRead.model_validate(post, from_attributes=True)

@router.delete("/{post_id}", status_code=204)
async def api_delete_post(
    post_id: str,
    service: PostService = Depends(get_post_service),
    current: User = Depends(get_current_user),
):
    ok = await service.delete_post(post_id, current)
    if not ok:
        raise HTTPException(403, "Forbidden or not found")
    return
