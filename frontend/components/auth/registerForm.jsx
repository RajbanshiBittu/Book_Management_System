"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import API from "@/services/api";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import PasswordStrength from "@/components/ui/PasswordStrength";
import Link from "next/link";

export default function RegisterForm() {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const router = useRouter();
  const password = watch("password");

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      await API.post("/api/auth/register", {
        name: data.name,
        email: data.email,
        password: data.password,
      });
      toast.success("Account created! Please sign in.");
      router.push("/login");
    } catch (error) {
      toast.error(error.response?.data?.detail || "Registration failed");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Full name"
        type="text"
        placeholder="John Doe"
        {...register("name", {
          required: "Full name is required",
          minLength: { value: 2, message: "Name must be at least 2 characters" },
        })}
        error={!!errors.name}
        hint={errors.name?.message}
        required
      />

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

      <div>
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          {...register("password", {
            required: "Password is required",
            minLength: { value: 8, message: "Password must be at least 8 characters" },
          })}
          error={!!errors.password}
          hint={errors.password?.message}
          showPasswordToggle
          required
        />
        <PasswordStrength password={password} />
      </div>

      <Input
        label="Confirm password"
        type="password"
        placeholder="••••••••"
        {...register("confirmPassword", {
          required: "Please confirm your password",
        })}
        error={!!errors.confirmPassword || (password && password !== watch("confirmPassword"))}
        hint={
          errors.confirmPassword?.message ||
          (password && password !== watch("confirmPassword") ? "Passwords do not match" : "")
        }
        showPasswordToggle
        required
      />

      <Button
        type="submit"
        variant="primary"
        loading={isSubmitting}
        fullWidth
        size="lg"
      >
        Create account
      </Button>

      <p className="text-center text-gray-600 text-sm">
        Already have an account?{" "}
        <Link href="/login" className="text-indigo-600 font-semibold hover:text-indigo-700">
          Sign in instead
        </Link>
      </p>
    </form>
  );
}
