"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import API from "@/services/api";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Link from "next/link";

export default function LoginForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [rememberMe, setRememberMe] = useState(false);
  const router = useRouter();

  const onSubmit = async (data) => {
    try {
      await API.post("/api/auth/login", data);
      toast.success("Welcome back! 👋");
      router.push("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.detail || "Invalid email or password");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Email address"
        type="email"
        placeholder="you@example.com"
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Enter a valid email address",
          },
        })}
        error={!!errors.email}
        hint={errors.email?.message}
        required
      />

      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        {...register("password", { required: "Password is required" })}
        error={!!errors.password}
        hint={errors.password?.message}
        showPasswordToggle
        required
      />

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          <span className="text-sm text-gray-700">Remember me</span>
        </label>
        <Link href="/forgot-password" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
          Forgot password?
        </Link>
      </div>

      <Button
        type="submit"
        variant="primary"
        loading={isSubmitting}
        fullWidth
        size="lg"
      >
        Sign in
      </Button>

      <p className="text-center text-gray-600 text-sm">
        Don't have an account?{" "}
        <Link href="/register" className="text-indigo-600 font-semibold hover:text-indigo-700">
          Create one free
        </Link>
      </p>
    </form>
  );
}
