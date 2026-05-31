from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie

from app.models.user_model import User
from app.models.book_model import Book
from icecream import ic

from app.core.config import settings

client = AsyncIOMotorClient(settings.MONGODB_URL)

database = client.get_database(settings.DATABASE_NAME)


async def init_db():
    await init_beanie(
        database=database,
        document_models=[User, Book]
    )
    
    ic("conncetion done")