import React from "react";

interface StatusBadgeProps {
  status: "In Transit" | "Processing" | "Ready for Pickup" | "Normal" | "Action Needed";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  let bgColor = "bg-gray-100";
  let textColor = "text-gray-600";
  let dotColor = "bg-gray-400";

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
      bgColor = "bg-[#00A6A6]/10";
      textColor = "text-[#008B8B]";
      dotColor = "bg-[#00A6A6]";
      break;
    case "Normal":
      bgColor = "bg-[#00A6A6]/10";
      textColor = "text-[#008B8B]";
      dotColor = "hidden";
      break;
    case "Action Needed":
      bgColor = "bg-[#D4145A]/10";
      textColor = "text-[#D4145A]";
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
