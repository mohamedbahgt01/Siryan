import React from "react";
import { Trash2 } from "lucide-react";
import { ExpiredMedication } from "../types/inventory-alerts-maintenance";

interface ExpiredMedicationItemProps {
  item: ExpiredMedication;
  onDispose: (item: ExpiredMedication) => void;
}

export function ExpiredMedicationItem({ item, onDispose }: ExpiredMedicationItemProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-xl mb-3 shadow-sm border border-rose-50">
      <div>
        <h4 className="text-sm font-semibold text-gray-900">{item.medicationName}</h4>
        <p className="text-xs text-rose-500 mt-1">Expired: {item.expiredDate}</p>
      </div>
      <button
        onClick={() => onDispose(item)}
        className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors shrink-0"
        aria-label={`Dispose ${item.medicationName}`}
      >
        <Trash2 className="h-5 w-5" />
      </button>
    </div>
  );
}
