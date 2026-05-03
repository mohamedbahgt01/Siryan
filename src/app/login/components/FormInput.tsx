"use client";

import { cn } from "@/lib/utils";

interface FormInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  icon: React.ReactNode;
  error?: string;
}

/**
 * Styled form input with left icon adornment and error display.
 */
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
      <label
        htmlFor={id}
        className="block text-sm font-semibold tracking-[0.02em] text-brand-muted mb-2"
      >
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-muted">
          {icon}
        </div>
        <input
          id={id}
          name={id}
          className={cn(
            "block w-full pl-10 pr-3 py-3 bg-brand-surface border rounded-lg text-base text-brand-text placeholder-brand-outline transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary",
            error
              ? "border-brand-error"
              : "border-brand-outline",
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
          className="mt-1.5 text-xs text-brand-error font-medium"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
