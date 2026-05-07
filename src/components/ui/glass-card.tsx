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
        "border border-[#E8E2D8] bg-white shadow-[0_18px_50px_rgba(23,40,58,0.07)]",
      elevated:
        "border border-[#E8E2D8] bg-white shadow-[0_24px_70px_rgba(23,40,58,0.12)]",
      subtle:
        "border border-[#E8E2D8]/80 bg-[#FFFDF7]/80 shadow-[0_14px_36px_rgba(23,40,58,0.05)]",
    };
    const paddings = { sm: "p-4", md: "p-6", lg: "p-8" };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-3xl transition-all duration-200 dark:border-white/10 dark:bg-white/[0.04]",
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
