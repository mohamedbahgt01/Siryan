import React from "react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  variant?: "success" | "warning" | "danger" | "info" | "default";
}

export function StatusBadge({ status, variant = "default" }: StatusBadgeProps) {
  const variants = {
    success: "bg-[#059669]/10 text-[#059669]",
    warning: "bg-amber-100 text-amber-800",
    danger: "bg-[var(--accent)]/10 text-[var(--accent)]",
    info: "bg-blue-100 text-blue-800",
    default: "bg-slate-100 text-slate-700",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold",
        variants[variant]
      )}
    >
      {status}
    </span>
  );
}
