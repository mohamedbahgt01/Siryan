import React from "react";
import { Trash2 } from "lucide-react";
import { ExpiredMedication } from "../types/inventory-alerts-maintenance";

interface ExpiredMedicationItemProps {
  item: ExpiredMedication;
  onDispose: (item: ExpiredMedication) => void;
}

export function ExpiredMedicationItem({ item, onDispose }: ExpiredMedicationItemProps) {
  return (
    <div className="mb-3 flex items-center justify-between rounded-2xl border border-[var(--accent)]/10 bg-[var(--card-bg)] p-4 shadow-sm">
      <div>
        <h4 className="text-sm font-black text-[var(--text-primary)]">{item.medicationName}</h4>
        <p className="mt-1 text-xs font-bold text-[var(--accent)]">Expired: {item.expiredDate}</p>
      </div>
      <button
        onClick={() => onDispose(item)}
        className="shrink-0 rounded-xl p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent)]/10 hover:text-[var(--accent)]"
        aria-label={`Dispose ${item.medicationName}`}
      >
        <Trash2 className="h-5 w-5" />
      </button>
    </div>
  );
}
