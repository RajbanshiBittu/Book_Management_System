from fastapi import HTTPException
from app.models.user_model import User
from app.schemas.auth_schema import RegisterSchema, LoginSchema
from app.utils.password_handler import hash_password, verify_password
from app.utils.jwt_handler import create_access_token


async def register_service(user_data: RegisterSchema):

    existing_user = await User.find_one(
        User.email == user_data.email
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="User already exists"
        )

    hashed_password = hash_password(
        user_data.password
    )

    new_user = User(
        name=user_data.name,
        email=user_data.email,
        password=hashed_password,
        role=user_data.role
    )

    await new_user.insert()

    return {
        "id": str(new_user.id),
        "name": new_user.name,
        "email": new_user.email,
        "role": new_user.role
    }


async def login_service(login_data: LoginSchema):

    user = await User.find_one(
        User.email == login_data.email
    )

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    is_password_valid = verify_password(
        login_data.password,
        user.password
    )

    if not is_password_valid:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    token = create_access_token(
        {
            "user_id": str(user.id),
            "email": user.email,
            "role": user.role
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }