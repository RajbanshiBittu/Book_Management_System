from beanie import Document
from datetime import datetime
from typing import Optional


class Book(Document):
    title: str
    author: str
    isbn: str
    category: str
    price: float
    published_date: str
    description: Optional[str] = None
    cover_image: Optional[str] = None
    stock: int
    created_by: str
    created_at: datetime = datetime.utcnow()

    class Settings:
        name = "books"