import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "subtle";
  padding?: "sm" | "md" | "lg";
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = "default", padding = "md", children, ...props }, ref) => {
    const variants = {
      default: "bg-white/72 backdrop-blur-xl border border-white/50 shadow-sm",
      elevated: "bg-white/80 backdrop-blur-xl border border-white/60 shadow-md",
      subtle: "bg-white/50 backdrop-blur-lg border border-white/30",
    };
    const paddings = { sm: "p-4", md: "p-6", lg: "p-8" };

    return (
      <div
        ref={ref}
        className={cn("rounded-2xl transition-all duration-200", variants[variant], paddings[padding], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
GlassCard.displayName = "GlassCard";
