"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import DashboardLayout from "@/components/layout/DashboardLayout";
import UpdateBookForm from "@/components/books/UpdateBookForm";
import Card from "@/components/ui/Card";
import API from "@/services/api";
import toast from "react-hot-toast";
import { BookOpen, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Loader from "@/components/ui/Loader";

export default function UpdateBookPage() {
  const { id } = useParams();
  const router = useRouter();
  const { isAdmin, loading: authLoading } = useAuth();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAdmin) {
      toast.error("Only admins allowed");
      router.push("/books");
    }
  }, [authLoading, isAdmin, router]);


  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await API.get(`/api/books/${id}`);
        setBook(res.data.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load book details");
        router.push("/books");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchBook();
  }, [id, router]);

  const onSubmit = async (data) => {
    try {
      setUpdating(true);

      const payload = {
        title: data.title.trim(),
        author: data.author.trim(),
        category: data.category.trim(),
        isbn: data.isbn.trim(),
        price: Number(data.price),
        published_date: data.published_date,
        cover_image: data.cover_image?.trim() || "",
        description: data.description?.trim() || "",
        stock: Number(data.stock),
      };

      await API.put(`/api/books/${id}`, payload);

      toast.success("Book updated successfully");

      setTimeout(() => {
        router.push("/books");
      }, 800);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update book");
    } finally {
      setUpdating(false);
    }
  };


  if (authLoading || loading) {
    return (
      <DashboardLayout>
        <Loader />
      </DashboardLayout>
    );
  }

  if (!isAdmin || !book) return null;

 
  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-3xl mx-auto px-4">

          {/* Back Button */}
          <Link href="/books">
            <Button variant="ghost" size="sm" icon={ArrowLeft}>
              Back to Books
            </Button>
          </Link>

          {/* Header */}
          <div className="flex items-center gap-4 mt-4 mb-6">
            <div className="w-12 h-12 bg-indigo-100 flex items-center justify-center rounded-lg">
              <BookOpen className="text-indigo-600" />
            </div>
            <h1 className="text-3xl font-bold">Update Book</h1>
          </div>

          {/* Form */}
          <Card className="p-6">
            <UpdateBookForm
              onSubmit={onSubmit}
              isLoading={updating}
              initialData={book}
            />
          </Card>

        </div>
      </div>
    </DashboardLayout>
  );
}