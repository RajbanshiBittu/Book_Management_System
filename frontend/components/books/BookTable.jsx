"use client";

import { Edit2, Trash2 } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function BookTable({ books = [], onDelete, isAdmin = false }) {
  if (!books || books.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <p className="text-gray-500">No books found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-6 py-3 text-left font-semibold text-gray-700">Title</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-700">Author</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-700">Category</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-700">Price</th>
            <th className="px-6 py-3 text-left font-semibold text-gray-700">Stock</th>
            {isAdmin && (
              <th className="px-6 py-3 text-left font-semibold text-gray-700">Actions</th>
            )}
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book._id} className="border-b hover:bg-gray-50 transition">
              <td className="px-6 py-4 font-medium text-gray-800">{book.title}</td>
              <td className="px-6 py-4 text-gray-600">{book.author}</td>
              <td className="px-6 py-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {book.category}
                </span>
              </td>
              <td className="px-6 py-4 font-semibold text-green-600">${book.price}</td>
              <td className="px-6 py-4 text-gray-600">{book.stock || 0}</td>
              {isAdmin && (
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <Link href={`/books/edit/${book._id}`}>
                      <Button variant="secondary" className="p-2" title="Edit">
                        <Edit2 size={18} />
                      </Button>
                    </Link>
                    <Button
                      variant="danger"
                      onClick={() => onDelete(book._id)}
                      className="p-2"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </Button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
