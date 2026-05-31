"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Plus, TrendingUp } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatsCard from "@/components/ui/StatsCard";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Loader from "@/components/ui/Loader";
import API from "@/services/api";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await API.get("/api/books?limit=100");
        setBooks(response.data.data.books || []);
      } catch (error) {
        console.error("Error fetching books:", error);
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const totalBooks = books.length;
  const totalStock = books.reduce((sum, book) => sum + (book.stock || 0), 0);
  const totalValue = books.reduce((sum, book) => sum + ((book.price || 0) * (book.stock || 0)), 0);
  const categories = new Set(books.map((book) => book.category)).size;

  const recentBooks = books.slice(-5).reverse();

  if (loading) {
    return (
      <DashboardLayout>
        <Loader />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user?.name || "Reader"}! 👋</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Total Books"
          value={totalBooks}
          icon={BookOpen}
          color="indigo"
          trend={totalBooks > 0 ? "↑ Complete" : "Start adding"}
        />
        <StatsCard
          title="In Stock"
          value={totalStock}
          icon={BookOpen}
          color="green"
          trend={`${Math.round((totalStock / (totalBooks * 5 || 1)) * 100)}% available`}
        />
        <StatsCard
          title="Categories"
          value={categories}
          icon={BookOpen}
          color="blue"
          trend={`Across ${totalBooks} books`}
        />
        <StatsCard
          title="Collection Value"
          value={`$${totalValue.toLocaleString("en-US", { maximumFractionDigits: 0 })}`}
          icon={TrendingUp}
          color="purple"
          trend={totalValue > 0 ? "Total worth" : "No books yet"}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {user?.role==="admin" && (
          <Card className="text-center p-8 hover:shadow-lg cursor-pointer transition-all">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4">
            <Plus className="w-6 h-6 text-indigo-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Add New Book</h3>
          <p className="text-sm text-gray-600 mb-4">Expand your collection</p>
          <Link href="/books/add">
            <Button variant="outline" fullWidth size="sm">
              Add Book
            </Button>
          </Link>
        </Card>
        )}

        <Card className="text-center p-8 hover:shadow-lg cursor-pointer transition-all">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
            <BookOpen className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">View Books</h3>
          <p className="text-sm text-gray-600 mb-4">Browse your collection</p>
          <Link href="/books">
            <Button variant="outline" fullWidth size="sm">
              View All
            </Button>
          </Link>
        </Card>

        <Card className="text-center p-8 hover:shadow-lg cursor-pointer transition-all">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
            <TrendingUp className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Analytics</h3>
          <p className="text-sm text-gray-600 mb-4">View insights</p>
          <Button variant="outline" fullWidth size="sm" disabled>
            Coming Soon
          </Button>
        </Card>
      </div>

      {/* Recent Books */}
      {recentBooks.length > 0 && (
        <Card
          header={
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Recent Books Added</h2>
              <Link href="/books">
                <Button variant="ghost" size="sm">
                  View All →
                </Button>
              </Link>
            </div>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left font-semibold text-gray-700 py-3 px-4">Title</th>
                  <th className="text-left font-semibold text-gray-700 py-3 px-4">Author</th>
                  <th className="text-left font-semibold text-gray-700 py-3 px-4">Category</th>
                  <th className="text-right font-semibold text-gray-700 py-3 px-4">Stock</th>
                </tr>
              </thead>
              <tbody>
                {recentBooks.map((book) => (
                  <tr key={book._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-900">{book.title}</td>
                    <td className="py-3 px-4 text-gray-600">{book.author}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700">
                        {book.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-gray-600">{book.stock || 0} pcs</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Empty State */}
      {totalBooks === 0 && (
        <Card className="text-center p-12">
          <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-1">No books yet</h3>
          <p className="text-gray-600 mb-6">Start building your collection by adding your first book.</p>
          <Link href="/books/add">
            <Button variant="primary" icon={Plus}>
              Add First Book
            </Button>
          </Link>
        </Card>
      )}
    </DashboardLayout>
  );
}