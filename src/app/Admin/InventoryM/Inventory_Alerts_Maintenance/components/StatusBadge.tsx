import React from "react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  statusLabel: string;
  variant?: "overdue" | "due-soon" | "default";
}

export function StatusBadge({ statusLabel, variant = "default" }: StatusBadgeProps) {
  const variants = {
    "overdue": "bg-[var(--accent)]/10 text-[var(--accent)]",
    "due-soon": "bg-amber-100 text-amber-800",
    "default": "bg-slate-100 text-slate-700",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold",
        variants[variant]
      )}
    >
      {statusLabel}
    </span>
  );
}
