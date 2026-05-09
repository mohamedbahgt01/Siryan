"use client";

import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

type Option = {
  value: string;
  label: string;
};

type RegisterFormSelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  id: string;
  label: string;
  error?: string;
  options: Option[];
  placeholder?: string;
};

export function RegisterFormSelect({
  id,
  label,
  error,
  options,
  placeholder = "Select an option",
  required,
  ...props
}: RegisterFormSelectProps) {
  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-bold text-[var(--text-primary)]">
        {label}
        {required ? <span className="sr-only"> required</span> : null}
      </label>
      <div className="relative">
        <select
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          required={required}
          className={`min-h-12 w-full cursor-pointer appearance-none rounded-xl border bg-[var(--surface)] px-4 pr-11 text-base font-medium text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/10 ${
            error ? "border-[#BA1A1A]" : "border-[var(--border)]"
          }`}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-secondary)]"
        />
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-sm font-medium text-[#BA1A1A]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
