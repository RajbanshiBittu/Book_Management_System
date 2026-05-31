"use client";

import { useEffect, useState } from "react";
import API from "@/services/api";
import BookCard from "@/components/books/BookCard";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import toast from "react-hot-toast";
import { BookOpen } from "lucide-react";

export default function BookList() {
    console.log("BookList rendered");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchBooks (){
    try {
      const response = await API.get("/api/books?limit=100");
      console.log("Books received:", response.data.data.books.length);
      console.log(response.data.data.books);
      setBooks(response.data.data.books || []);
    } catch (error) {
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  // async function fetchBooks(){
  //   console.log("fetchbooks called");
  //   try {
  //     const response = await API.get("/api/books?limit=100");
  //     console.log("Total books from API:", response.data.data.books.length);
  //     setBooks(response.data.data.books || []);
  //   } catch (error) {
  //     console.error("API Error:", error);
  //     console.error(error.response?.data);
  //     setBooks([]);
  //   }finally{
  //     setLoading(false);
  //   }
  // }

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this book?")) {
      try {
        await API.delete(`/api/books/${id}`);
        setBooks((prev) => prev.filter((book) => book._id !== id));
        toast.success("Book deleted successfully");
      } catch (error) {
        toast.error("Failed to delete book");
      }
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!books || books.length === 0) {
    return (
      <EmptyState
        title="No Books Found"
        description="Start by adding your first book to the collection"
        icon={BookOpen}
        actionLabel="Add a Book"
        onAction={() => (window.location.href = "/books/add")}
      />
    );
  }

  return (
    <section className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Featured Books</h2>
          <p className="text-gray-600">Discover and manage books in your collection</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((book) => (
            <BookCard key={book._id} book={book} onDelete={handleDelete} />
          ))}
        </div>
      </div>
    </section>
  );
}
