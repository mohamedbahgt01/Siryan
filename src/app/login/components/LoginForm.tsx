"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HiOutlineEnvelope } from "react-icons/hi2";

import type { LoginFormData, LoginFormErrors } from "../types/login";
import { validateLoginForm } from "../utils/login-validation";

import { FormInput } from "./FormInput";
import { PasswordInput } from "./PasswordInput";
import { RoleHints } from "./RoleHints";

import { supabase } from "@/supabase";


export function LoginForm() {
  const router = useRouter();

  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [errors, setErrors] = useState<LoginFormErrors>({});

  const [isLoading, setIsLoading] = useState(false);

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name as keyof LoginFormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }

    if (feedback) {
      setFeedback(null);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const validationErrors = validateLoginForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);
    setFeedback(null);

    try {
      // 1. تسجيل الدخول
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (authError) {
        throw authError;
      }

      // 2. نجيب الرول بتاع اليوزر من جدول profiles
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", authData.user.id)
        .single();

      if (profileError) {
        throw new Error("Could not fetch user profile details.");
      }

      const userRole = profileData.role;

      setFeedback({
        type: "success",
        message: "Login successful! Redirecting...",
      });

      // 3. التوجيه بناءً على الرول
      setTimeout(() => {
        if (userRole === "patient") {
          router.push("/patient/dashboard"); // غير اللينك ده للينك صفحة المريض عندك
        } else if (userRole === "doctor") {
          router.push("/Doctor/Dashboard"); // غير اللينك ده للينك صفحة الدكتور
        } else if (userRole === "admin") {
          router.push("/Admin/Dashboard"); // لينك الأدمن
        } else {
          router.push("/"); // لو ملوش رول أو حصلت مشكلة، وديه للصفحة الرئيسية
        }
      }, 800);

    } catch (err) {
      setFeedback({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "An unexpected error occurred.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full">
      <div>
        <div className="mb-10 text-center">
          <h1 className="mb-2 text-4xl font-black leading-tight text-[#17283A] sm:text-[2.65rem]">
            Welcome Back
          </h1>

          <p className="text-lg font-medium text-[#64748B]">
            Please log in to your account.
          </p>
        </div>

        {feedback && (
          <div
            className={`mb-6 rounded-lg px-4 py-3 text-sm font-medium ${
              feedback.type === "success"
                ? "bg-brand-soft-green text-brand-primary"
                : "bg-brand-error-container text-brand-error"
            }`}
            role="alert"
          >
            {feedback.message}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-4.5"
          noValidate
        >
          <FormInput
            id="email"
            name="email"
            label="Email"
            icon={<HiOutlineEnvelope className="h-5 w-5" />}
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            autoComplete="email"
            required
          />

          <PasswordInput
            id="password"
            name="password"
            label="Password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            autoComplete="current-password"
            required
          />

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="rememberMe"
                name="rememberMe"
                type="checkbox"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="h-4 w-4 cursor-pointer rounded border-brand-outline bg-brand-surface text-brand-primary focus:ring-brand-primary"
              />

              <label
                htmlFor="rememberMe"
                className="ml-2 block cursor-pointer text-sm text-brand-muted"
              >
                Remember me
              </label>
            </div>

            <Link
              href="/forgot-password"
              className="text-sm font-bold text-[#D4145A] transition-colors hover:text-[#A9154D]"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="flex h-14 w-full cursor-pointer items-center justify-center rounded-2xl bg-[#D4145A] px-4 text-base font-extrabold text-white shadow-[0_20px_45px_rgba(212,20,90,0.24)] transition-colors hover:bg-[#A9154D] focus:outline-none focus:ring-2 focus:ring-[#D4145A] focus:ring-offset-2 focus:ring-offset-[#FFFDF7] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 animate-spin"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />

                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>

                Signing in...
              </span>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <RoleHints />
      </div>

      <div className="mt-7 text-center">
        <p className="text-base font-medium text-[#64748B]">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-black text-[#17283A] transition-colors hover:text-[#D4145A]"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}