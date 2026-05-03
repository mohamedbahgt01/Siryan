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
      bgColor = "bg-[#f5e6e1]";
      textColor = "text-[#8c5a4d]";
      dotColor = "bg-[#d17a60]";
      break;
    case "Processing":
      bgColor = "bg-gray-200/60";
      textColor = "text-gray-700";
      dotColor = "bg-gray-500";
      break;
    case "Ready for Pickup":
      bgColor = "bg-[#e8f1e9]";
      textColor = "text-[#4a7251]";
      dotColor = "bg-[#60a86d]";
      break;
    case "Normal":
      bgColor = "bg-[#e8f1e9]";
      textColor = "text-[#4a7251]";
      dotColor = "hidden";
      break;
    case "Action Needed":
      bgColor = "bg-[#ffe4e1]";
      textColor = "text-[#b24d4d]";
      dotColor = "hidden";
      break;
  }

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-wide ${bgColor} ${textColor}`}>
      {dotColor !== "hidden" && (
        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${dotColor}`}></span>
      )}
      {status}
    </span>
  );
}
