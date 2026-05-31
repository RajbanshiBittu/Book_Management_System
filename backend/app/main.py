from fastapi import FastAPI
from app.core.database import init_db
from icecream import ic # type: ignore

from app.routes.book_routes import router as book_router
from app.routes.auth_routes import router as auth_router
from app.middleware.auth_middleware import AuthMiddleware
from app.seeds.admin_seed import create_admin
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv



load_dotenv()

app = FastAPI(
    title="Book Management API"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def start_database():
    ic("inside init")
    await init_db()
    await create_admin()


@app.get("/")
async def root():
    return {
        "message": "Book Management System API"
    }

app.include_router(auth_router)   
app.include_router(book_router)
app.add_middleware(AuthMiddleware)