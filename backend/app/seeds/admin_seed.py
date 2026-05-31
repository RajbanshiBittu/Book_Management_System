import os
from app.models.user_model import User
from app.utils.password_handler import hash_password
from app.core.config import settings


async def create_admin():
    
    admin = await User.find_one(
        User.email == settings.ADMIN_EMAIL
    )

    if admin:
        print("Admin already exists")
        return

    admin_user = User(
        name=settings.ADMIN_NAME,
        email=settings.ADMIN_EMAIL,
        password=hash_password(settings.ADMIN_PASSWORD),
        role="admin"
    )

    await admin_user.insert()

    print("Admin account created successfully")