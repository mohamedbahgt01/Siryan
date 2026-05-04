"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HiOutlineEnvelope } from "react-icons/hi2";
import type { LoginFormData, LoginFormErrors } from "../types/login";
import { validateLoginForm, simulateLogin, getDashboardForRole } from "../utils/login-validation";
import { FormInput } from "./FormInput";
import { PasswordInput } from "./PasswordInput";
import { RoleHints } from "./RoleHints";

/**
 * Login form with validation, loading state, password toggle,
 * remember-me, and simulated authentication.
 */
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
    // Clear field-level error on change
    if (errors[name as keyof LoginFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    // Clear general feedback
    if (feedback) setFeedback(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    // Validate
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
      setFeedback({ type: "success", message: "Login successful! Redirecting…" });
      // Redirect based on role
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
    <div className="w-full max-w-[440px] relative z-10">
      {/* Glassmorphic Container */}
      <div className="bg-white/80 backdrop-blur-xl border border-white/40 rounded-xl p-8 sm:p-10 shadow-[0_8px_32px_rgba(0,64,64,0.05)]">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-brand-text mb-2">
            Welcome Back
          </h2>
          <p className="text-base text-brand-muted">
            Please enter your credentials to access your portal.
          </p>
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`mb-6 px-4 py-3 rounded-lg text-sm font-medium ${
              feedback.type === "success"
                ? "bg-brand-soft-green text-brand-primary"
                : "bg-brand-error-container text-brand-error"
            }`}
            role="alert"
          >
            {feedback.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {/* Email */}
          <FormInput
            id="email"
            name="email"
            label="Email Address"
            icon={<HiOutlineEnvelope className="w-5 h-5" />}
            type="email"
            placeholder="dr.smith@hospital.org"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            autoComplete="email"
            required
          />

          {/* Password */}
          <PasswordInput
            id="password"
            name="password"
            label="Password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            autoComplete="current-password"
            required
          />

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="rememberMe"
                name="rememberMe"
                type="checkbox"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-brand-outline rounded bg-brand-surface cursor-pointer"
              />
              <label
                htmlFor="rememberMe"
                className="ml-2 block text-sm text-brand-muted cursor-pointer"
              >
                Remember me
              </label>
            </div>
            <Link
              href="/forgot-password"
              className="text-sm font-semibold tracking-[0.02em] text-brand-primary hover:text-brand-primary-light transition-colors"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center py-3 px-4 rounded-lg shadow-sm font-semibold text-sm text-white bg-brand-primary hover:bg-brand-primary-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin h-4 w-4"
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
                Signing in…
              </span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Role Hints */}
        <RoleHints />
      </div>

      {/* Registration Link */}
      <div className="mt-8 text-center">
        <p className="text-base text-brand-muted">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold tracking-[0.02em] text-brand-primary hover:text-brand-primary-light transition-colors ml-1"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
