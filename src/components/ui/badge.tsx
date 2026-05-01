import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline" | "destructive";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "bg-brand-primary/10 text-brand-primary border-brand-primary/20",
    secondary: "bg-brand-surface text-brand-muted border-brand-outline/30",
    outline: "bg-transparent text-brand-text border-brand-outline",
    destructive: "bg-red-100 text-red-700 border-red-200",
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
