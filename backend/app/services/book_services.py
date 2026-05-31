from fastapi import HTTPException, status
from beanie import PydanticObjectId
from bson import ObjectId
from app.models.book_model import Book
from app.schemas.book_schema import CreateBookSchema, UpdateBookSchema
from bson import ObjectId




async def create_book_service(book_data: CreateBookSchema, current_user):

    new_book = Book(
        title=book_data.title,
        author=book_data.author,
        isbn=book_data.isbn,
        category=book_data.category,
        price=book_data.price,
        published_date=book_data.published_date,
        description=book_data.description,
        cover_image=book_data.cover_image,
        stock=book_data.stock,
        created_by=current_user.email  # Use authenticated user's email
    )

    await new_book.insert()

    return new_book


async def get_books_service(
    page: int,
    limit: int ,
    search: str = None,
    category: str = None,
    sort_by: str = "created_at",
    order: str = "desc"
):

    query = {}

    # Search by title
    if search:
        query["title"] = {
            "$regex": search,
            "$options": "i"
        }

    # Filter by category
    if category:
        query["category"] = category

    # Sorting
    sort_order = -1 if order == "desc" else 1

    skip = (page - 1) * limit

    books = (
        await Book.find(query)
        .sort([(sort_by, sort_order)])
        .skip(skip)
        .limit(limit)
        .to_list()
    )

    total_books = await Book.find(query).count()

    return {
        "books": books,
        "pagination": {
            "total": total_books,
            "page": page,
            "limit": limit,
            "total_pages": (total_books + limit - 1) // limit
        }
    }
    
async def get_book_service(book_id: str):
    if not ObjectId.is_valid(book_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid book ID format"
        )

    book = await Book.get(book_id)

    if not book:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Book not found"
        )

    return book   




async def get_book_by_id_service(book_id: str, current_user):
    book = await Book.find_one({"_id": ObjectId(book_id)})

    if not book:
        return {
            "success": False,
            "message": "Book not found"
        }

    return {
        "success": True,
        "book": book
    } 

async def update_book_service(
    book_id: str,
    book_data: UpdateBookSchema,
    current_user
):

    existing_book = await Book.get(PydanticObjectId(book_id))

    if not existing_book:
        raise HTTPException(
            status_code=404,
            detail="Book not found"
        )

    update_data = book_data.dict(exclude_unset=True)

    for key, value in update_data.items():
        setattr(existing_book, key, value)

    await existing_book.save()

    return existing_book


async def delete_book_service(book_id: str, current_user):

    existing_book = await Book.get(
        PydanticObjectId(book_id)
    )

    if not existing_book:
        raise HTTPException(
            status_code=404,
            detail="Book not found"
        )

    await existing_book.delete()

    return True