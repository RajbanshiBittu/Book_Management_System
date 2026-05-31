"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

import DashboardLayout from "@/components/layout/DashboardLayout";
import BookTable from "@/components/books/BookTable";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import Button from "@/components/ui/Button";
import API from "@/services/api";
import toast from "react-hot-toast";
import { BookOpen } from "lucide-react";

export default function BooksPage() {
    const { isAdmin } = useAuth();
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");


    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await API.get("/api/books");
                setBooks(response.data.data.books || []);
            } catch (error) {
                console.log("Error fetching books", error);
                setBooks([]);
            }finally{
                setLoading(false);
            }
        }
        
        fetchBooks();
    }, []);

    const deleteBook = async (id) => {
        if (confirm("Are you sure you want to delete this book?")) {
            try {
                await API.delete(`/api/books/${id}`);
                setBooks((prev) => prev.filter((book) => book._id !== id));
                toast.success("Book deleted successfully");
            } catch (error) {
                console.log("Error deleting book:", error);
                toast.error(error.response?.data?.detail || "Failed to delete book. Please try again.");
            }
        }
    };

    const filteredBooks = books.filter((book) =>
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) {
        return (
            <DashboardLayout>
            <Loader />
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="mb-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Books</h1>
                        <p className="text-gray-600 mt-1">
                            {isAdmin ? "Manage your book collection" : "Browse available books"}
                        </p>
                    </div>
                    {isAdmin && (
                        <Link href="/books/add">
                            <Button variant="primary" className="flex items-center gap-2">
                                <span>➕</span> Add Book
                            </Button>
                        </Link>
                    )}
                </div>
                {/* Search Bar */}
                <div className="mb-6">
                    <input type="text" placeholder="Search by title, author, or category..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                </div>
            </div>

            {filteredBooks.length === 0 ? (
                <EmptyState 
                    title={searchQuery ? "No books found" : "No books yet"} 
                    description={
                        searchQuery ? "Try adjusting your search criteria" : "Start browsing the book collection"
                    }
                    icon={BookOpen}
                    actionLabel={searchQuery ? "Clear Search" : undefined}
                    onAction={() => searchQuery && setSearchQuery("")}
                />
            ) : (
                <BookTable 
                    books={filteredBooks} 
                    onDelete={deleteBook}
                    isAdmin={isAdmin}
                />
            )}
        </DashboardLayout>
    );
}