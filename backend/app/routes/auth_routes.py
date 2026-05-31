from fastapi import APIRouter, Depends, Response
from app.schemas.auth_schema import RegisterSchema, LoginSchema
from app.services.auth_services import register_service, login_service
from app.dependencies.auth_dependency import get_current_user

router = APIRouter(
    prefix="/api/auth",
    tags=["Authentication"]
)


@router.post("/register")
async def register(user: RegisterSchema):
    created_user = await register_service(user)

    return {
        "success": True,
        "message": "User registered successfully",
        "data": created_user
    }


@router.post("/login")
async def login(
    login_data: LoginSchema, response: Response
):

    token = await login_service(login_data)

    access_token = token["access_token"]
    
    response.set_cookie(
        key="access_token",
        value=token["access_token"],
        httponly=True,
        secure=False,  # Set to True in production with HTTPS
        samesite="lax",
        max_age=60*60*24
    )
    
    return {
        "success": True,
        "message": "Login successful",
        "data": token
    }


@router.post("/logout")
async def logout(response: Response):
    response.delete_cookie("access_token")
    return {"success": True, "message": "Logged Out"}

@router.get("/profile")
async def profile(
    current_user = Depends(get_current_user)
):

    return {
        "success": True,
        "data": {
            "id": str(current_user.id),
            "name": current_user.name,
            "email": current_user.email,
            "role": current_user.role
        }
    }