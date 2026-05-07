import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline" | "destructive";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "border-[#D4145A]/20 bg-[#D4145A]/10 text-[#D4145A]",
    secondary: "border-[#00A6A6]/20 bg-[#00A6A6]/10 text-[#008B8B]",
    outline: "border-[#E8E2D8] bg-white text-[#17283A]",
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
