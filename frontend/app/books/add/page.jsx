"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import DashboardLayout from "@/components/layout/DashboardLayout";
import BookForm from "@/components/books/BookForm";
import Card from "@/components/ui/Card";
import API from "@/services/api";
import toast from "react-hot-toast";
import { BookOpen, ArrowLeft, Lock } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Loader from "@/components/ui/Loader";

export default function AddBookPage() {
  const router = useRouter();
  const { isAdmin, loading: authLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  // Redirect non-admins - use effect to prevent hydration issues
  useEffect(() => {
    if (!authLoading && !isAdmin) {
      toast.error("Only administrators can add books.");
      router.push("/books");
    }
  }, [authLoading, isAdmin, router]);

  // Show loading state while checking auth
  if (authLoading) {
    return (
      <DashboardLayout>
        <Loader />
      </DashboardLayout>
    );
  }

  // Don't render form if not admin
  if (!isAdmin) {
    return null;
  }

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);

      // Prepare the payload with correct field names and types
      const payload = {
        title: data.title.trim(),
        author: data.author.trim(),
        category: data.category.trim(),
        isbn: data.isbn.trim(),
        price: parseFloat(data.price) || 0,
        published_date: data.published_date,
        cover_image: data.cover_image?.trim() || "",
        description: data.description?.trim() || "",
        stock: parseInt(data.stock) || 0,
      };

      // Call API to create book
      const response = await API.post("/api/books", payload);

      // Show success notification
      toast.success("📚 Book added successfully!");

      // Redirect to books list after short delay for UX
      setTimeout(() => {
        router.push("/books");
      }, 1000);
    } catch (error) {
      setIsLoading(false);

      // Handle different error scenarios
      if (error.response?.status === 401) {
        toast.error("Session expired. Please log in again.");
        router.push("/login");
      } else if (error.response?.status === 403) {
        toast.error("You don't have permission to add books.");
        router.push("/books");
      } else if (error.response?.data?.detail) {
        // Server validation error
        toast.error(error.response.data.detail);
      } else if (error.message === "Network Error") {
        toast.error("Network error. Please check your connection.");
      } else {
        toast.error("Failed to add book. Please make sure backend is running.");
      }

      console.error("Error adding book:", error);
    }
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header with Back Button */}
          <div className="mb-8">
            <Link href="/books">
              <Button 
                variant="ghost" 
                size="sm" 
                icon={ArrowLeft}
                className="mb-4"
              >
                Back to Books
              </Button>
            </Link>

            {/* Page Title */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <BookOpen size={24} className="text-indigo-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Add New Book</h1>
                <p className="text-gray-600 mt-1">Create a new book entry in your collection</p>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <Card className="p-8">
            <BookForm onSubmit={onSubmit} isLoading={isLoading} />
          </Card>

          {/* Help Text */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Tip:</strong> Make sure to fill in all required fields marked with an asterisk (*). 
              Cover image URL should be a direct link to the book cover image.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}