from fastapi import Request
from starlette.middleware.base import BaseHTTPMiddleware
from icecream import ic # type: ignore


class AuthMiddleware(BaseHTTPMiddleware):

    async def dispatch(self, request: Request, call_next):
        ic("Middleware executed")
        response = await call_next(request)
        return response