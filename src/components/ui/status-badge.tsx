import React from "react";
import { cn } from "@/lib/utils";

type StatusVariant =
  | "confirmed" | "pending" | "cancelled" | "completed" | "no-show"
  | "available" | "in-surgery" | "on-rounds" | "on-leave" | "busy"
  | "active" | "inactive" | "blocked"
  | "critical" | "warning" | "info";

interface StatusBadgeProps {
  status: StatusVariant;
  label?: string;
  className?: string;
  dot?: boolean;
}

const statusConfig: Record<StatusVariant, { bg: string; text: string; label: string }> = {
  confirmed: { bg: "bg-emerald-100", text: "text-emerald-700", label: "Confirmed" },
  pending: { bg: "bg-amber-100", text: "text-amber-700", label: "Pending" },
  cancelled: { bg: "bg-red-100", text: "text-red-700", label: "Cancelled" },
  completed: { bg: "bg-blue-100", text: "text-blue-700", label: "Completed" },
  "no-show": { bg: "bg-gray-100", text: "text-gray-600", label: "No Show" },
  available: { bg: "bg-emerald-100", text: "text-emerald-700", label: "Available" },
  "in-surgery": { bg: "bg-red-100", text: "text-red-700", label: "In Surgery" },
  "on-rounds": { bg: "bg-violet-100", text: "text-violet-700", label: "On Rounds" },
  "on-leave": { bg: "bg-gray-100", text: "text-gray-600", label: "On Leave" },
  busy: { bg: "bg-amber-100", text: "text-amber-700", label: "Busy" },
  active: { bg: "bg-emerald-100", text: "text-emerald-700", label: "Active" },
  inactive: { bg: "bg-gray-100", text: "text-gray-600", label: "Inactive" },
  blocked: { bg: "bg-red-100", text: "text-red-700", label: "Blocked" },
  critical: { bg: "bg-red-100", text: "text-red-700", label: "Critical" },
  warning: { bg: "bg-amber-100", text: "text-amber-700", label: "Warning" },
  info: { bg: "bg-blue-100", text: "text-blue-700", label: "Info" },
};

export function StatusBadge({ status, label, className, dot = false }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.info;
  const displayLabel = label || config.label;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
        config.bg, config.text, className
      )}
    >
      {dot && (
        <span className={cn("h-1.5 w-1.5 rounded-full", config.text.replace("text-", "bg-"))} />
      )}
      {displayLabel}
    </span>
  );
}
