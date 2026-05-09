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

            "block h-13.5 w-full rounded-2xl border bg-white/80 pl-14 pr-4 text-base text-[#17283A] shadow-sm placeholder:text-[#64748B] transition-colors focus:border-[#D4145A] focus:outline-none focus:ring-4 focus:ring-[#D4145A]/10",
            error ? "border-brand-error" : "border-[#E8E2D8]",
      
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
