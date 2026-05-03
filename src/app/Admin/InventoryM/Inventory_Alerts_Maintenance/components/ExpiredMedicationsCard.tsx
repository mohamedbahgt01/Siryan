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
    <div className="bg-rose-50/50 rounded-2xl shadow-sm border border-rose-200 overflow-hidden flex flex-col h-full">
      <div className="p-6 pb-4 flex items-start gap-4">
        <div className="bg-rose-100 text-rose-600 p-3 rounded-full shrink-0">
          <CalendarX className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Expired Medications</h3>
          <p className="text-sm text-gray-500 mt-1">Requires immediate disposal</p>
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
