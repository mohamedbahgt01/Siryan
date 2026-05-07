import React from "react";
import { Wrench } from "lucide-react";
import { MaintenanceItem } from "../types/inventory-alerts-maintenance";
import { MaintenanceCard } from "./MaintenanceCard";
import { EmptyState } from "./EmptyState";

interface EquipmentMaintenanceSectionProps {
  items: MaintenanceItem[];
  onScheduleService: (item: MaintenanceItem) => void;
}

export function EquipmentMaintenanceSection({ items, onScheduleService }: EquipmentMaintenanceSectionProps) {
  const pendingItems = items.filter(i => i.status === "overdue" || i.status === "due-soon");

  return (
    <div className="mt-6 overflow-hidden rounded-3xl border border-[#E8E2D8] bg-white shadow-[0_18px_50px_rgba(23,40,58,0.07)]">
      <div className="flex items-start gap-4 border-b border-[#E8E2D8] p-8">
        <div className="shrink-0 rounded-2xl bg-[#00A6A6]/10 p-3 text-[#008B8B]">
          <Wrench className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-2xl font-black tracking-tight text-[#17283A]">Equipment Maintenance</h3>
          <p className="mt-1 text-sm font-medium text-[#64748B]">Scheduled calibrations and urgent repairs</p>
        </div>
      </div>

      <div className="bg-[#FAF7EF]/45 p-8">
        {pendingItems.length === 0 ? (
          <div className="rounded-2xl border border-[#E8E2D8] bg-white shadow-sm">
            <EmptyState 
              title="All equipment operational" 
              description="No maintenance required at the moment."
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {pendingItems.map(item => (
              <MaintenanceCard 
                key={item.id} 
                item={item} 
                onScheduleService={onScheduleService} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
