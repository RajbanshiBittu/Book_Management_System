from pydantic import BaseModel, Field
from typing import Optional


class CreateBookSchema(BaseModel):
    title: str = Field(..., min_length=2, max_length=100)
    author: str = Field(..., min_length=2, max_length=50)
    isbn: str
    category: str
    price: float
    published_date: str
    description: Optional[str] = None
    cover_image: Optional[str] = None
    stock: int
    
    
class UpdateBookSchema(BaseModel):
    title: Optional[str] = None
    author: Optional[str] = None
    isbn: Optional[str] = None
    category: Optional[str] = None
    price: Optional[float] = None
    published_date: Optional[str] = None
    description: Optional[str] = None
    cover_image: Optional[str] = None
    stock: Optional[int] = None