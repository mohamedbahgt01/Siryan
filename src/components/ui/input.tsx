import React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        "flex h-11 w-full rounded-2xl border border-[#E8E2D8] bg-white px-3 py-2 text-sm font-medium text-[#17283A] transition-colors",
        "placeholder:text-[#94A3B8]",
        "focus:border-[#D4145A] focus:outline-none focus:ring-4 focus:ring-[#D4145A]/10",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
