"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  HiOutlineLockOpen,
  HiOutlineEnvelope,
  HiOutlineArrowRight,
  HiOutlineArrowLeft,
  HiOutlineCheckCircle,
} from "react-icons/hi2";
import type { ForgotPasswordFormValues, ForgotPasswordFormErrors } from "../types/forgot-password";
import {
  validateForgotPasswordForm,
  buildForgotPasswordPayload,
  simulateSendResetCode,
} from "../utils/forgot-password-validation";
import { AuthCard } from "./AuthCard";

/**
 * Forgot-password form with validation, loading, and success states.
 * Accepts email or phone; shows inline errors; simulates API call.
 */
export function ForgotPasswordForm() {
  const [formData, setFormData] = useState<ForgotPasswordFormValues>({
    contact: "",
  });
  const [errors, setErrors] = useState<ForgotPasswordFormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData({ contact: e.target.value });
    if (errors.contact) setErrors({});
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const validationErrors = validateForgotPasswordForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      const payload = buildForgotPasswordPayload(formData);
      await simulateSendResetCode(payload);
      setIsSuccess(true);
    } catch {
      setErrors({
        general: "Something went wrong. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthCard className="flex flex-col gap-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <HiOutlineLockOpen className="w-10 h-10 text-[var(--primary)]" />
        </div>
        <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-2">
          Reset Your Password
        </h2>
        <p className="text-base text-[var(--text-secondary)]">
          Enter your email or phone number to receive a secure reset code.
        </p>
      </div>

      {/* Success State */}
      {isSuccess ? (
        <div className="flex flex-col items-center gap-4 py-4">
          <div className="w-14 h-14 rounded-full bg-[var(--primary-container)] flex items-center justify-center">
            <HiOutlineCheckCircle className="w-8 h-8 text-[var(--primary)]" />
          </div>
          <p className="text-base font-semibold text-[var(--text-primary)] text-center">
            Reset code sent successfully.
          </p>
          <p className="text-sm text-[var(--text-secondary)] text-center">
            Please check your email or phone for the secure reset code.
          </p>
          <Link
            href="/login"
            className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:text-[var(--primary-hover)] transition-colors"
          >
            <HiOutlineArrowLeft className="w-4 h-4" />
            Return to Login
          </Link>
        </div>
      ) : (
        <>
          {/* General Error */}
          {errors.general && (
            <div
              className="px-4 py-3 rounded-lg text-sm font-medium bg-brand-error-container text-brand-error"
              role="alert"
            >
              {errors.general}
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 mt-2"
            noValidate
          >
            {/* Input */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="recovery-contact"
                className="text-sm font-semibold tracking-[0.02em] text-[var(--text-primary)]"
              >
                Email or Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--text-secondary)]">
                  <HiOutlineEnvelope className="w-5 h-5" />
                </div>
                <input
                  id="recovery-contact"
                  name="recovery-contact"
                  type="text"
                  placeholder="e.g., doctor@hospital.com"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                  autoComplete="email tel"
                  className={`w-full pl-10 pr-4 py-3 bg-[var(--surface)] border rounded-lg text-base text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-colors shadow-sm ${
                    errors.contact
                      ? "border-brand-error"
                      : "border-[var(--border)]"
                  }`}
                  aria-invalid={!!errors.contact}
                  aria-describedby={
                    errors.contact ? "recovery-contact-error" : undefined
                  }
                />
              </div>
              {errors.contact && (
                <p
                  id="recovery-contact-error"
                  className="text-xs text-brand-error font-medium"
                  role="alert"
                >
                  {errors.contact}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-6 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-semibold text-sm rounded-lg transition-colors shadow-sm mt-2 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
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
                  Sending…
                </span>
              ) : (
                <>
                  Send Reset Code
                  <HiOutlineArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Return to Login */}
          <div className="text-center border-t border-[var(--border)] pt-6">
            <Link
              href="/login"
              className="text-sm font-semibold tracking-[0.02em] text-[var(--primary)] hover:text-[var(--primary-hover)] flex items-center justify-center gap-1.5 transition-colors"
            >
              <HiOutlineArrowLeft className="w-4 h-4" />
              Return to Login
            </Link>
          </div>
        </>
      )}
    </AuthCard>
  );
}
