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
    <div className={`bg-white rounded-3xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] border border-gray-100/50 flex flex-col h-[220px] relative overflow-hidden`}>
      {hasWarningBg && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#ffe4e1]/60 rounded-full -mr-10 -mt-10 blur-xl z-0 pointer-events-none" />
      )}
      
      <div className="flex justify-between items-start z-10">
        <div className={`p-3 rounded-2xl ${iconBgColor} ${iconColor}`}>
          {icon}
        </div>
        {badgeStatus && <StatusBadge status={badgeStatus} />}
      </div>
      
      <div className="mt-auto z-10">
        <h3 className="text-[44px] leading-none font-bold text-gray-900 mb-2">{value}</h3>
        <p className="text-[15px] font-semibold text-gray-500">{label}</p>
      </div>
    </div>
  );
}
