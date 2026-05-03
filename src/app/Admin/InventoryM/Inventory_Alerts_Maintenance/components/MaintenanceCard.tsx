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
    if (isOverdue) return "border-r-rose-600";
    if (item.status === "due-soon") return "border-r-amber-700";
    if (isScheduled) return "border-r-teal-600";
    return "border-r-gray-300";
  };

  const getIcon = () => {
    if (item.equipmentName.includes("Ventilator")) {
      return <Wind className="h-5 w-5" />;
    }
    return <Stethoscope className="h-5 w-5" />;
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col h-full border-r-4 ${getBorderColor()}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="bg-gray-100 text-gray-600 p-2.5 rounded-lg">
          {getIcon()}
        </div>
        <StatusBadge 
          statusLabel={isScheduled ? "Scheduled" : item.statusLabel} 
          variant={isScheduled ? "default" : (isOverdue ? "overdue" : "due-soon")} 
        />
      </div>

      <div className="mb-4 flex-1">
        <h4 className="text-base font-semibold text-gray-900 leading-tight mb-1">{item.equipmentName}</h4>
        <p className="text-sm text-gray-500">{item.location}</p>
      </div>

      <div className={`flex items-start gap-2 p-3 rounded-lg mb-5 text-sm ${
        isOverdue ? "bg-rose-50 text-rose-800" : "bg-amber-50 text-amber-800"
      }`}>
        <Info className={`h-4 w-4 shrink-0 mt-0.5 ${isOverdue ? "text-rose-600" : "text-amber-700"}`} />
        <p className="leading-snug">{item.message}</p>
      </div>

      <button
        onClick={() => !isScheduled && onScheduleService(item)}
        disabled={isScheduled}
        className={`w-full py-2.5 text-sm font-medium rounded-full transition-colors border ${
          isScheduled 
            ? "bg-gray-50 border-gray-200 text-gray-500 cursor-not-allowed" 
            : "bg-white border-teal-700 text-teal-700 hover:bg-teal-50"
        }`}
      >
        {isScheduled ? "Scheduled" : "Schedule Service"}
      </button>
    </div>
  );
}
