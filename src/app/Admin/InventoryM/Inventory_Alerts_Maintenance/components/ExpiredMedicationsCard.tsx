import React from "react";
import { CalendarX } from "lucide-react";
import { ExpiredMedication } from "../types/inventory-alerts-maintenance";
import { ExpiredMedicationItem } from "./ExpiredMedicationItem";
import { EmptyState } from "./EmptyState";

interface ExpiredMedicationsCardProps {
  items: ExpiredMedication[];
  onDispose: (item: ExpiredMedication) => void;
}

export function ExpiredMedicationsCard({ items, onDispose }: ExpiredMedicationsCardProps) {
  const pendingItems = items.filter(i => i.status === "pending-disposal");

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--accent)]/20 bg-[var(--accent)]/5 shadow-[0_18px_50px_rgba(23,40,58,0.07)]">
      <div className="p-6 pb-4 flex items-start gap-4">
        <div className="shrink-0 rounded-2xl bg-[var(--accent)]/10 p-3 text-[var(--accent)]">
          <CalendarX className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-xl font-black text-[var(--text-primary)]">Expired Medications</h3>
          <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">Requires immediate disposal</p>
        </div>
      </div>

      <div className="p-6 pt-2 flex-1 overflow-y-auto">
        {pendingItems.length === 0 ? (
          <EmptyState 
            title="Clean inventory" 
            description="No expired medications pending disposal."
          />
        ) : (
          <div className="flex flex-col">
            {pendingItems.map(item => (
              <ExpiredMedicationItem 
                key={item.id} 
                item={item} 
                onDispose={onDispose} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
