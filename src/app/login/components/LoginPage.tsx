"use client";

import { LoginVisualPanel } from "./LoginVisualPanel";
import { LoginForm } from "./LoginForm";
import { AuthBrand } from "./AuthBrand";

/**
 * Full-page login layout — split-screen on desktop,
 * single-column with mobile brand header on small screens.
 */
export function LoginPage() {
  return (
    <div className="h-screen flex overflow-hidden bg-brand-surface text-brand-text">
      {/* Left: Visual Panel (lg+) */}
      <LoginVisualPanel />

      {/* Right: Form Canvas */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-white relative">
        {/* Subtle left-edge gradient */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-l from-transparent to-brand-surface/30" />

        <div className="w-full max-w-[440px] relative z-10">
          {/* Mobile Brand Header */}
          <div className="flex lg:hidden items-center justify-center mb-10">
            <AuthBrand size="lg" />
          </div>

          <LoginForm />
        </div>
      </div>
    </div>
  );
}
