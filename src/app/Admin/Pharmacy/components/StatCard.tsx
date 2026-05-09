import React from "react";
import { StatusBadge } from "./StatusBadge";

interface StatCardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  badgeStatus?: "Normal" | "Action Needed";
  iconBgColor?: string;
  iconColor?: string;
  hasWarningBg?: boolean;
}

export function StatCard({ 
  icon, 
  value, 
  label, 
  badgeStatus, 
  iconBgColor = "bg-[#e8f1e9]", 
  iconColor = "text-[#147a73]",
  hasWarningBg = false 
}: StatCardProps) {
  return (
    <div className="relative flex h-[220px] flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-[0_18px_50px_rgba(23,40,58,0.07)]">
      {hasWarningBg && (
        <div className="pointer-events-none absolute right-0 top-0 z-0 -mr-10 -mt-10 h-32 w-32 rounded-full bg-[var(--accent)]/10 blur-xl" />
      )}
      
      <div className="flex justify-between items-start z-10">
        <div className={`rounded-2xl p-3 ${iconBgColor} ${iconColor}`}>
          {icon}
        </div>
        {badgeStatus && <StatusBadge status={badgeStatus} />}
      </div>
      
      <div className="mt-auto z-10">
        <h3 className="mb-2 text-[44px] font-black leading-none text-[var(--text-primary)]">{value}</h3>
        <p className="text-[15px] font-bold text-[var(--text-secondary)]">{label}</p>
      </div>
    </div>
  );
}
