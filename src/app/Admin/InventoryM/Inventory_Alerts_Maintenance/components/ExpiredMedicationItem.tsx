import React from "react";
import { Trash2 } from "lucide-react";
import { ExpiredMedication } from "../types/inventory-alerts-maintenance";

interface ExpiredMedicationItemProps {
  item: ExpiredMedication;
  onDispose: (item: ExpiredMedication) => void;
}

export function ExpiredMedicationItem({ item, onDispose }: ExpiredMedicationItemProps) {
  return (
    <div className="mb-3 flex items-center justify-between rounded-2xl border border-[#D4145A]/10 bg-white p-4 shadow-sm">
      <div>
        <h4 className="text-sm font-black text-[#17283A]">{item.medicationName}</h4>
        <p className="mt-1 text-xs font-bold text-[#D4145A]">Expired: {item.expiredDate}</p>
      </div>
      <button
        onClick={() => onDispose(item)}
        className="shrink-0 rounded-xl p-2 text-[#64748B] transition-colors hover:bg-[#D4145A]/10 hover:text-[#D4145A]"
        aria-label={`Dispose ${item.medicationName}`}
      >
        <Trash2 className="h-5 w-5" />
      </button>
    </div>
  );
}
