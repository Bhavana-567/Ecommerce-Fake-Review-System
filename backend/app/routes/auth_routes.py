from fastapi import APIRouter
from app.dependencies.auth import get_current_user
from fastapi import Depends

from app.schemas.auth_schema import RegisterSchema, LoginSchema
from app.services.auth_service import register_user, login_user

router = APIRouter()

@router.post("/register")
def register(user: RegisterSchema):
    return register_user(user)

@router.post("/login")
def login(user: LoginSchema):
    return login_user(user)
@router.get("/profile")
def profile(user=Depends(get_current_user)):
    return {
        "message": "Welcome",
        "user": user
    }
