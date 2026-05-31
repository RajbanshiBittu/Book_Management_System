from fastapi import APIRouter, Query, Depends, HTTPException, status
from app.schemas.book_schema import CreateBookSchema, UpdateBookSchema
from bson import ObjectId
from app.services.book_services import (
    create_book_service,
    get_books_service,
    update_book_service,
    delete_book_service,
    get_book_by_id_service
)
from app.models.book_model import Book
from app.dependencies.auth_dependency import get_current_user
from app.dependencies.role_dependency import require_admin

router = APIRouter(
    prefix="/api/books",
    tags=["Books"]
)


@router.post("/")
async def create_book(
    book: CreateBookSchema,
    admin = Depends(require_admin)
):

    created_book = await create_book_service(book, admin)

    return {
        "success": True,
        "message": "Book created successfully",
        "data": created_book
    }


@router.get("/")
async def get_books(
    page: int = Query(1, ge=1),
    limit: int = Query(100, ge=1, le=100),
    search: str = None,
    category: str = None,
    sort_by: str = "created_at",
    order: str = "desc",
    current_user = Depends(get_current_user)
):

    books = await get_books_service(
        page,
        limit,
        search,
        category,
        sort_by,
        order
    )

    return {
        "success": True,
        "message": "Books fetched successfully",
        "data": books
    }

# @router.get("/{book_id}")
# async def get_book(
#     book_id: str,
#     current_user = Depends(get_current_user)
# ):
    
#     book = await get_book_by_id_service(book_id)
    
#     return {
#         "status": "success",
#         "message": "Book fetched successfully",
#         "data": book.model_dump()
#     }

@router.get("/{book_id}")
async def get_book(
    book_id: str,
    current_user = Depends(get_current_user)
    ):
    
    book =  await get_book_by_id_service(book_id, current_user)
    return {
        "data": book
    }
    
@router.put("/{book_id}")
async def update_book(
    book_id: str,
    book: UpdateBookSchema,
    admin = Depends(require_admin)
):

    updated_book = await update_book_service(
        book_id,
        book,
        admin
    )

    return {
        "success": True,
        "message": "Book updated successfully",
        "data": updated_book
    }
    
@router.delete("/{book_id}")
async def delete_book(
    book_id: str,
    admin = Depends(require_admin)
):
    await delete_book_service(book_id, admin)

    return {
        "success": True,
        "message": "Book deleted successfully"
    }