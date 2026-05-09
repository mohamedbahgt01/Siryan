"use client";

import Link from "next/link";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi2";
import { AuthBrand } from "./AuthBrand";
import { ForgotPasswordForm } from "./ForgotPasswordForm";

/**
 * Full-page forgot-password layout.
 * Centered card with decorative background blurs.
 */
export function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-6 bg-[var(--surface)] relative overflow-hidden text-[var(--text-primary)]">
      {/* Decorative Blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[var(--primary-hover)]/15 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] rounded-full bg-[var(--primary-container)]/25 blur-[80px] pointer-events-none" />

      <main className="w-full max-w-md z-10">
        {/* Brand */}
        <AuthBrand />

        {/* Form Card */}
        <ForgotPasswordForm />

        {/* Help Link */}
        <div className="text-center mt-8">
          <Link
            href="#"
            className="text-sm text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors flex items-center justify-center gap-1.5"
          >
            <HiOutlineQuestionMarkCircle className="w-4 h-4" />
            Need further assistance? Contact IT Support.
          </Link>
        </div>
      </main>
    </div>
  );
}
