"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { AlertCircle } from "lucide-react";

export default function BookForm({ onSubmit, initialData = null, isLoading = false }) {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors }, watch } = useForm({
    defaultValues: initialData || {
      title: "",
      author: "",
      category: "",
      isbn: "",
      price: "",
      published_date: "",
      cover_image: "",
      description: "",
      stock: "",
    },
  });

  const stock = watch("stock");

  // Validation for URL format
  const validateUrl = (value) => {
    if (!value) return true; // Optional field
    try {
      new URL(value);
      return true;
    } catch {
      return "Please enter a valid URL";
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Page Header */}
      <div className="mb-8">
        <p className="text-gray-600 text-sm">Add a new book to your collection. Fields marked with * are required.</p>
      </div>

      {/* Title and Author Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Title */}
        <div>
          <Input
            label="Title"
            type="text"
            placeholder="e.g., The Great Gatsby"
            {...register("title", {
              required: "Title is required",
              minLength: { value: 2, message: "Title must be at least 2 characters" },
              maxLength: { value: 100, message: "Title cannot exceed 100 characters" },
            })}
            error={!!errors.title}
            hint={errors.title?.message}
            required
          />
        </div>

        {/* Author */}
        <div>
          <Input
            label="Author"
            type="text"
            placeholder="e.g., F. Scott Fitzgerald"
            {...register("author", {
              required: "Author is required",
              minLength: { value: 2, message: "Author must be at least 2 characters" },
              maxLength: { value: 50, message: "Author name cannot exceed 50 characters" },
            })}
            error={!!errors.author}
            hint={errors.author?.message}
            required
          />
        </div>
      </div>

      {/* Category and ISBN Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Category */}
        <div>
          <Input
            label="Category"
            type="text"
            placeholder="e.g., Fiction, Science, History"
            {...register("category", { required: "Category is required" })}
            error={!!errors.category}
            hint={errors.category?.message}
            required
          />
        </div>

        {/* ISBN */}
        <div>
          <Input
            label="ISBN"
            type="text"
            placeholder="e.g., 978-0743273565"
            {...register("isbn", {
              required: "ISBN is required",
              minLength: { value: 10, message: "ISBN must be at least 10 characters" },
            })}
            error={!!errors.isbn}
            hint={errors.isbn?.message}
            required
          />
        </div>
      </div>

      {/* Price and Published Date Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Price */}
        <div>
          <Input
            label="Price"
            type="number"
            placeholder="0.00"
            step="0.01"
            {...register("price", {
              required: "Price is required",
              min: { value: 0, message: "Price cannot be negative" },
              valueAsNumber: true,
            })}
            error={!!errors.price}
            hint={errors.price?.message}
            required
          />
        </div>

        {/* Published Date */}
        <div>
          <Input
            label="Published Date"
            type="date"
            {...register("published_date", {
              required: "Published date is required",
            })}
            error={!!errors.published_date}
            hint={errors.published_date?.message}
            required
          />
        </div>
      </div>

      {/* Cover Image URL */}
      <div>
        <Input
          label="Cover Image URL"
          type="text"
          placeholder="https://example.com/image.jpg"
          {...register("cover_image", { validate: validateUrl })}
          error={!!errors.cover_image}
          hint={errors.cover_image?.message || "Optional: Provide a direct link to the book cover image"}
        />
      </div>

      {/* Stock (Available Copies) */}
      <div>
        <Input
          label="Stock (Available Copies)"
          type="number"
          placeholder="0"
          {...register("stock", {
            required: "Stock is required",
            min: { value: 0, message: "Stock cannot be negative" },
            valueAsNumber: true,
          })}
          error={!!errors.stock}
          hint={errors.stock?.message || "Number of available copies in stock"}
          required
        />
      </div>

      {/* Description */}
      <div>
        <Textarea
          label="Description"
          placeholder="Enter a detailed description of the book (optional)"
          {...register("description")}
          rows={5}
          hint="Provide key information about the book, plot, or any other relevant details"
        />
      </div>

      {/* Form Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200">
        <Button
          type="button"
          variant="outline"
          fullWidth
          onClick={handleCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={isLoading}
          disabled={isLoading}
        >
          Add Book
        </Button>
      </div>
    </form>
  );
}
