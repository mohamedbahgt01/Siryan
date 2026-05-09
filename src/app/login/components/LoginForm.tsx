"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HiOutlineEnvelope } from "react-icons/hi2";
import type { LoginFormData, LoginFormErrors } from "../types/login";
import {
  validateLoginForm,
  simulateLogin,
  getDashboardForRole,
} from "../utils/login-validation";
import { FormInput } from "./FormInput";
import { PasswordInput } from "./PasswordInput";
import { RoleHints } from "./RoleHints";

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
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    if (feedback) setFeedback(null);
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
      const result = await simulateLogin(formData);
      setFeedback({ type: "success", message: "Login successful! Redirecting..." });
      const dashboard = getDashboardForRole(result.role);
      setTimeout(() => router.push(dashboard), 800);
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
          <h1 className="mb-2 text-4xl font-black leading-tight text-[var(--text-primary)] sm:text-[2.65rem]">
            Welcome Back
          </h1>
          <p className="text-lg font-medium text-[var(--text-secondary)]">
            Please log in to your account.
          </p>
        </div>

        {feedback && (
          <div
            className={`mb-6 rounded-lg px-4 py-3 text-sm font-medium ${
              feedback.type === "success"
                ? "bg-[var(--primary-container)] text-[var(--primary)]"
                : "bg-brand-error-container text-brand-error"
            }`}
            role="alert"
          >
            {feedback.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-[18px]" noValidate>
          <FormInput
            id="email"
            name="email"
            label="Email or phone"
            icon={<HiOutlineEnvelope className="h-5 w-5" />}
            type="text"
            placeholder="Email/Phone"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            autoComplete="username"
            required
          />

          <PasswordInput
            id="password"
            name="password"
            label="Password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            autoComplete="current-password"
            required
          />

          <div className="flex items-center justify-end">
            <div className="hidden items-center">
              <input
                id="rememberMe"
                name="rememberMe"
                type="checkbox"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="h-4 w-4 cursor-pointer rounded border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] focus:ring-[var(--primary)]"
              />
              <label
                htmlFor="rememberMe"
                className="ml-2 block cursor-pointer text-sm text-[var(--text-secondary)]"
              >
                Remember me
              </label>
            </div>
            <Link
              href="/forgot-password"
              className="text-sm font-bold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="flex h-[56px] w-full cursor-pointer items-center justify-center rounded-2xl bg-[var(--accent)] px-4 text-base font-extrabold text-white shadow-[0_20px_45px_rgba(212,20,90,0.24)] transition-colors hover:bg-[var(--accent-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--surface)] disabled:cursor-not-allowed disabled:opacity-60"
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
        <p className="text-base font-medium text-[var(--text-secondary)]">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-black text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
          >
            Register.
          </Link>
        </p>
      </div>
    </div>
  );
}
