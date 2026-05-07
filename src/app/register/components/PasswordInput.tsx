"use client";

import { useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";

type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  id: string;
  label: string;
  error?: string;
};

export function PasswordInput({
  id,
  label,
  error,
  required,
  ...props
}: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);
  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-bold text-[#17283A]">
        {label}
        {required ? <span className="sr-only"> required</span> : null}
      </label>
      <div className="relative">
        <input
          id={id}
          type={isVisible ? "text" : "password"}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          required={required}
          className={`min-h-12 w-full rounded-xl border bg-white px-4 pr-12 text-base font-medium text-[#17283A] outline-none transition-colors placeholder:text-[#94A3B8] focus:border-[#D4145A] focus:ring-4 focus:ring-[#D4145A]/10 ${
            error ? "border-[#BA1A1A]" : "border-[#E8E2D8]"
          }`}
          {...props}
        />
        <button
          type="button"
          aria-label={isVisible ? "Hide password" : "Show password"}
          onClick={() => setIsVisible((current) => !current)}
          className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#FAF7EF] hover:text-[#17283A] focus:outline-none focus:ring-2 focus:ring-[#D4145A]/40"
        >
          {isVisible ? (
            <EyeOff aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Eye aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-sm font-medium text-[#BA1A1A]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
