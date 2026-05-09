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
  confirmed: { bg: "bg-[var(--color-status-confirmed-bg)]", text: "text-[var(--color-status-confirmed)]", label: "Confirmed" },
  pending: { bg: "bg-[var(--color-status-pending-bg)]", text: "text-[var(--color-status-pending)]", label: "Pending" },
  cancelled: { bg: "bg-[var(--color-status-cancelled-bg)]", text: "text-[var(--color-status-cancelled)]", label: "Cancelled" },
  completed: { bg: "bg-[var(--color-status-completed-bg)]", text: "text-[var(--color-status-completed)]", label: "Completed" },
  "no-show": { bg: "bg-[var(--color-status-noshow-bg)]", text: "text-[var(--color-status-noshow)]", label: "No Show" },
  available: { bg: "bg-[var(--color-status-available-bg)]", text: "text-[var(--color-status-available)]", label: "Available" },
  "in-surgery": { bg: "bg-[var(--color-status-surgery-bg)]", text: "text-[var(--color-status-surgery)]", label: "In Surgery" },
  "on-rounds": { bg: "bg-[var(--color-status-rounds-bg)]", text: "text-[var(--color-status-rounds)]", label: "On Rounds" },
  "on-leave": { bg: "bg-[var(--color-status-leave-bg)]", text: "text-[var(--color-status-leave)]", label: "On Leave" },
  busy: { bg: "bg-[var(--color-status-busy-bg)]", text: "text-[var(--color-status-busy)]", label: "Busy" },
  active: { bg: "bg-[var(--color-status-confirmed-bg)]", text: "text-[var(--color-status-confirmed)]", label: "Active" },
  inactive: { bg: "bg-[var(--color-status-noshow-bg)]", text: "text-[var(--color-status-noshow)]", label: "Inactive" },
  blocked: { bg: "bg-[var(--color-status-cancelled-bg)]", text: "text-[var(--color-status-cancelled)]", label: "Blocked" },
  critical: { bg: "bg-[var(--color-status-cancelled-bg)]", text: "text-[var(--color-status-cancelled)]", label: "Critical" },
  warning: { bg: "bg-[var(--color-status-pending-bg)]", text: "text-[var(--color-status-pending)]", label: "Warning" },
  info: { bg: "bg-[var(--color-status-completed-bg)]", text: "text-[var(--color-status-completed)]", label: "Info" },
};

export function StatusBadge({ status, label, className, dot = false }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.info;
  const displayLabel = label || config.label;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold",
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
