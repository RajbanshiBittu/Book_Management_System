import { NextResponse } from "next/server";

const protectedRoutes = ["/dashboard", "/books", "/books/add", "/books/edit"];
const adminOnlyRoutes = ["/books/add", "/books/edit"];

export async function middleware(request) {
    const { pathname } = request.nextUrl;

    const isProtected = protectedRoutes.some(route => 
        pathname === route || pathname.startsWith(route + "/")
    );

    if (!isProtected) {
        return NextResponse.next();
    }

    try {
        const response = await fetch("http://localhost:8000/api/auth/profile", {
            method: "GET",
            credentials: "include",
            headers: {
                Cookie: request.headers.get("cookie") || "",
            },
        });

        if (!response.ok) {
            return NextResponse.redirect(new URL("/login", request.url));
        }

        // Check if route requires admin access
        const isAdminRoute = adminOnlyRoutes.some(route =>
            pathname === route || pathname.startsWith(route + "/")
        );

        if (isAdminRoute) {
            // Parse response to check user role
            const userData = await response.json();
            const userRole = userData?.data?.role || "user";

            if (userRole !== "admin") {
                // Non-admin trying to access admin route - redirect to books
                return NextResponse.redirect(new URL("/books", request.url));
            }
        }

        return NextResponse.next();
    } catch (error) {
        console.error("Middleware auth check failed:", error);
        return NextResponse.redirect(new URL("/login", request.url));
    }
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|public).*)",
  ],
};