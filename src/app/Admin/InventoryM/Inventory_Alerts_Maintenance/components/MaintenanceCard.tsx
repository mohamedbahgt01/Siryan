import React from "react";
import { Info, Stethoscope, Wind } from "lucide-react";
import { MaintenanceItem } from "../types/inventory-alerts-maintenance";
import { StatusBadge } from "./StatusBadge";

interface MaintenanceCardProps {
  item: MaintenanceItem;
  onScheduleService: (item: MaintenanceItem) => void;
}

export function MaintenanceCard({ item, onScheduleService }: MaintenanceCardProps) {
  const isOverdue = item.status === "overdue";
  const isScheduled = item.status === "scheduled";

  const getBorderColor = () => {
    if (isOverdue) return "border-r-[#D4145A]";
    if (item.status === "due-soon") return "border-r-amber-700";
    if (isScheduled) return "border-r-[#00A6A6]";
    return "border-r-[#E8E2D8]";
  };

  const getIcon = () => {
    if (item.equipmentName.includes("Ventilator")) {
      return <Wind className="h-5 w-5" />;
    }
    return <Stethoscope className="h-5 w-5" />;
  };

  return (
    <div className={`flex h-full flex-col rounded-2xl border border-[#E8E2D8] bg-white p-5 shadow-sm border-r-4 ${getBorderColor()}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="rounded-2xl bg-[#FAF7EF] p-2.5 text-[#64748B]">
          {getIcon()}
        </div>
        <StatusBadge 
          statusLabel={isScheduled ? "Scheduled" : item.statusLabel} 
          variant={isScheduled ? "default" : (isOverdue ? "overdue" : "due-soon")} 
        />
      </div>

      <div className="mb-4 flex-1">
        <h4 className="mb-1 text-base font-black leading-tight text-[#17283A]">{item.equipmentName}</h4>
        <p className="text-sm font-medium text-[#64748B]">{item.location}</p>
      </div>

      <div className={`flex items-start gap-2 p-3 rounded-lg mb-5 text-sm ${
        isOverdue ? "bg-[#D4145A]/10 text-[#D4145A]" : "bg-amber-50 text-amber-800"
      }`}>
        <Info className={`h-4 w-4 shrink-0 mt-0.5 ${isOverdue ? "text-[#D4145A]" : "text-amber-700"}`} />
        <p className="leading-snug">{item.message}</p>
      </div>

      <button
        onClick={() => !isScheduled && onScheduleService(item)}
        disabled={isScheduled}
        className={`w-full py-2.5 text-sm font-medium rounded-full transition-colors border ${
          isScheduled 
            ? "bg-slate-50 border-slate-200 text-slate-500 cursor-not-allowed" 
            : "bg-white border-[#00A6A6] text-[#008B8B] hover:bg-[#00A6A6]/10"
        }`}
      >
        {isScheduled ? "Scheduled" : "Schedule Service"}
      </button>
    </div>
  );
}
