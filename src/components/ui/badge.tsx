import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline" | "destructive";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "border-[var(--accent)]/20 bg-[var(--accent)]/10 text-[var(--accent)]",
    secondary: "border-[var(--primary)]/20 bg-[var(--primary-container)] text-[var(--primary)]",
    outline: "border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]",
    destructive: "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        variants[variant], className
      )}
      {...props}
    />
  );
}
