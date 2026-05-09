import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "subtle";
  padding?: "sm" | "md" | "lg";
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = "default", padding = "md", children, ...props }, ref) => {
    const variants = {
      default:
        "border border-[var(--card-border)] bg-[var(--card-bg)] shadow-[0_18px_50px_var(--card-shadow)]",
      elevated:
        "border border-[var(--card-border)] bg-[var(--card-bg)] shadow-[0_24px_70px_var(--card-shadow)]",
      subtle:
        "border border-[var(--border-subtle)] bg-[var(--surface-overlay)] shadow-[0_14px_36px_var(--card-shadow)]",
    };
    const paddings = { sm: "p-4", md: "p-6", lg: "p-8" };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-3xl transition-all duration-200",
          variants[variant],
          paddings[padding],
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
GlassCard.displayName = "GlassCard";
