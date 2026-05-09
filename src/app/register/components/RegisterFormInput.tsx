"use client";

import type { InputHTMLAttributes } from "react";

type RegisterFormInputProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
};

export function RegisterFormInput({
  id,
  label,
  error,
  className = "",
  required,
  ...props
}: RegisterFormInputProps) {
  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-bold text-[var(--text-primary)]">
        {label}
        {required ? <span className="sr-only"> required</span> : null}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        required={required}
        className={`min-h-12 w-full rounded-xl border bg-[var(--surface)] px-4 text-base font-medium text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/10 ${
          error ? "border-[#BA1A1A]" : "border-[var(--border)]"
        } ${className}`}
        {...props}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-sm font-medium text-[#BA1A1A]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
