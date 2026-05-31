"use client";

import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

export default function UpdateBookForm({
  onSubmit,
  initialData = null,
  isLoading = false,
}) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: {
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

  // ✅ IMPORTANT: populate form when data arrives
  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title || "",
        author: initialData.author || "",
        category: initialData.category || "",
        isbn: initialData.isbn || "",
        price: initialData.price || "",
        published_date: initialData.published_date || "",
        cover_image: initialData.cover_image || "",
        description: initialData.description || "",
        stock: initialData.stock || "",
      });
    }
  }, [initialData, reset]);

  const validateUrl = (value) => {
    if (!value) return true;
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

      {/* Header */}
      <div className="mb-8">
        <p className="text-gray-600 text-sm">
          Update book details. Fields marked with * are required.
        </p>
      </div>

      {/* Title + Author */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Title"
          {...register("title", { required: "Title is required" })}
          error={!!errors.title}
          hint={errors.title?.message}
        />

        <Input
          label="Author"
          {...register("author", { required: "Author is required" })}
          error={!!errors.author}
          hint={errors.author?.message}
        />
      </div>

      {/* Category + ISBN */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Category"
          {...register("category", { required: "Category is required" })}
          error={!!errors.category}
          hint={errors.category?.message}
        />

        <Input
          label="ISBN"
          {...register("isbn", { required: "ISBN is required" })}
          error={!!errors.isbn}
          hint={errors.isbn?.message}
        />
      </div>

      {/* Price + Date */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Price"
          type="number"
          {...register("price", { required: "Price is required" })}
          error={!!errors.price}
          hint={errors.price?.message}
        />

        <Input
          label="Published Date"
          type="date"
          {...register("published_date", {
            required: "Published date is required",
          })}
          error={!!errors.published_date}
          hint={errors.published_date?.message}
        />
      </div>

      {/* Cover Image */}
      <Input
        label="Cover Image URL"
        {...register("cover_image", { validate: validateUrl })}
        error={!!errors.cover_image}
        hint={errors.cover_image?.message}
      />

      {/* Stock */}
      <Input
        label="Stock"
        type="number"
        {...register("stock", { required: "Stock is required" })}
        error={!!errors.stock}
        hint={errors.stock?.message}
      />

      {/* Description */}
      <Textarea
        label="Description"
        {...register("description")}
        rows={5}
      />

      {/* Buttons */}
      <div className="flex gap-3 pt-6 border-t">
        <Button type="button" variant="outline" onClick={handleCancel}>
          Cancel
        </Button>

        <Button type="submit" loading={isLoading}>
          Update Book
        </Button>
      </div>
    </form>
  );
}