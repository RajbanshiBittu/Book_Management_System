"use client";

import Link from "next/link";
import { Edit2, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";

export default function BookCard({ book, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-gray-800 mb-1">{book.title}</h3>
        <p className="text-sm text-gray-600 mb-2">
          By <span className="font-semibold">{book.author}</span>
        </p>
        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
          {book.category}
        </span>
      </div>

      <p className="text-gray-700 text-sm mb-4 line-clamp-2">
        {book.description || "No description available"}
      </p>

      <div className="flex items-center justify-between mb-4">
        <div className="text-right">
          <p className="text-gray-600 text-xs">Price</p>
          <p className="text-xl font-bold text-green-600">${book.price}</p>
        </div>
      </div>

      <div className="flex gap-2">
        <Link href={`/books/edit/${book._id}`} className="flex-1">
          <Button variant="secondary" className="w-full flex items-center justify-center gap-2">
            <Edit2 size={16} />
            Edit
          </Button>
        </Link>
        <Button
          variant="danger"
          onClick={() => onDelete(book._id)}
          className="flex-1 flex items-center justify-center gap-2"
        >
          <Trash2 size={16} />
          Delete
        </Button>
      </div>
    </div>
  );
}
