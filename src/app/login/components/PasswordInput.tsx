"use client";

import { useState } from "react";
import { HiOutlineEye, HiOutlineEyeSlash, HiOutlineLockClosed } from "react-icons/hi2";
import { cn } from "@/lib/utils";

interface PasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  id: string;
  label: string;
  error?: string;
}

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
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-5 text-[var(--text-secondary)]">
          <HiOutlineLockClosed className="h-5 w-5" />
        </div>

        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          className={cn(
            "block h-[54px] w-full rounded-2xl border bg-[var(--surface-overlay)] pl-14 pr-14 text-base text-[var(--text-primary)] shadow-sm placeholder:text-[var(--text-secondary)] transition-colors focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10",
            error ? "border-brand-error" : "border-[var(--border)]",
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...rest}
        />

        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? (
            <HiOutlineEyeSlash className="h-5 w-5" />
          ) : (
            <HiOutlineEye className="h-5 w-5" />
          )}
        </button>
      </div>
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-xs font-medium text-brand-error"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
