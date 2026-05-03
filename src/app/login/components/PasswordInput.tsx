"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { HiOutlineEye, HiOutlineEyeSlash, HiOutlineLockClosed } from "react-icons/hi2";

interface PasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  id: string;
  label: string;
  error?: string;
}

/**
 * Password input with show/hide toggle and error display.
 */
export function PasswordInput({
  id,
  label,
  error,
  className,
  ...rest
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold tracking-[0.02em] text-brand-muted mb-2"
      >
        {label}
      </label>
      <div className="relative">
        {/* Lock icon */}
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-muted">
          <HiOutlineLockClosed className="w-5 h-5" />
        </div>

        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          className={cn(
            "block w-full pl-10 pr-10 py-3 bg-brand-surface border rounded-lg text-base text-brand-text placeholder-brand-outline transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary",
            error
              ? "border-brand-error"
              : "border-brand-outline",
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...rest}
        />

        {/* Visibility toggle */}
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-brand-muted hover:text-brand-primary transition-colors cursor-pointer"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? (
            <HiOutlineEyeSlash className="w-5 h-5" />
          ) : (
            <HiOutlineEye className="w-5 h-5" />
          )}
        </button>
      </div>
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-xs text-brand-error font-medium"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
