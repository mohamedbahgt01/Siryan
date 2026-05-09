import React from "react";

interface StatusBadgeProps {
  status: "In Transit" | "Processing" | "Ready for Pickup" | "Normal" | "Action Needed";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  let bgColor = "bg-[var(--surface-raised)]";
  let textColor = "text-[var(--text-secondary)]";
  let dotColor = "bg-[var(--text-muted)]";

  switch (status) {
    case "In Transit":
      bgColor = "bg-amber-100";
      textColor = "text-amber-700";
      dotColor = "bg-amber-500";
      break;
    case "Processing":
      bgColor = "bg-slate-100";
      textColor = "text-slate-700";
      dotColor = "bg-slate-500";
      break;
    case "Ready for Pickup":
      bgColor = "bg-[var(--accent)]/10";
      textColor = "text-[var(--accent)]";
      dotColor = "bg-[var(--accent)]";
      break;
    case "Normal":
      bgColor = "bg-[var(--accent)]/10";
      textColor = "text-[var(--accent)]";
      dotColor = "hidden";
      break;
    case "Action Needed":
      bgColor = "bg-[var(--accent)]/10";
      textColor = "text-[var(--accent)]";
      dotColor = "hidden";
      break;
  }

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-black tracking-wide ${bgColor} ${textColor}`}>
      {dotColor !== "hidden" && (
        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${dotColor}`}></span>
      )}
      {status}
    </span>
  );
}
