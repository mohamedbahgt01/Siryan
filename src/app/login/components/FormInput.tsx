"use client";

import { cn } from "@/lib/utils";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  icon: React.ReactNode;
  error?: string;
}

export function FormInput({
  id,
  label,
  icon,
  error,
  className,
  ...rest
}: FormInputProps) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-5 text-[var(--text-secondary)]">
          {icon}
        </div>
        <input
          id={id}
          name={id}
          className={cn(
            "block h-[54px] w-full rounded-2xl border bg-[var(--surface-overlay)] pl-14 pr-4 text-base text-[var(--text-primary)] shadow-sm placeholder:text-[var(--text-secondary)] transition-colors focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10",
            error ? "border-brand-error" : "border-[var(--border)]",
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...rest}
        />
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
