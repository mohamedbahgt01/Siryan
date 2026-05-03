import React from "react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  statusLabel: string;
  variant?: "overdue" | "due-soon" | "default";
}

export function StatusBadge({ statusLabel, variant = "default" }: StatusBadgeProps) {
  const variants = {
    "overdue": "bg-rose-100 text-rose-800",
    "due-soon": "bg-amber-100 text-amber-800",
    "default": "bg-gray-100 text-gray-800",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold",
        variants[variant]
      )}
    >
      {statusLabel}
    </span>
  );
}
