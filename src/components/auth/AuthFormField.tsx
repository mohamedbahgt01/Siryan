"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface AuthFormFieldProps {
  id: string;
  label: string;
  icon: React.ReactNode;
  type?: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Reusable form field with left icon adornment.
 * Renders a standard input by default; pass `children` to render a custom control (e.g. select).
 */
export function AuthFormField({
  id,
  label,
  icon,
  type = "text",
  placeholder,
  required = true,
  className,
  children,
}: AuthFormFieldProps) {
  const baseInputClasses =
    "w-full pl-10 pr-4 py-3 bg-[var(--surface)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-colors text-sm shadow-sm";

  return (
    <div className={cn("space-y-2", className)}>
      <label
        htmlFor={id}
        className="block text-sm font-semibold tracking-[0.02em] text-[var(--text-primary)]"
      >
        {label}
      </label>
      <div className="relative">
        {/* Icon */}
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--text-secondary)]">
          {icon}
        </div>

        {/* Control */}
        {children ?? (
          <input
            id={id}
            name={id}
            type={type}
            placeholder={placeholder}
            required={required}
            className={baseInputClasses}
          />
        )}
      </div>
    </div>
  );
}
