import React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        "flex h-10 w-full rounded-xl border border-brand-outline/50 bg-white/50 px-3 py-2 text-sm transition-colors",
        "placeholder:text-brand-muted/60",
        "focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
