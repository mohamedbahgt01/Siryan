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
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mt-6">
      <div className="p-8 border-b border-gray-100 flex items-start gap-4">
        <div className="bg-teal-50 text-teal-600 p-3 rounded-full shrink-0">
          <Wrench className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900 tracking-tight">Equipment Maintenance</h3>
          <p className="text-sm text-gray-500 mt-1">Scheduled calibrations and urgent repairs</p>
        </div>
      </div>

      <div className="p-8 bg-gray-50/30">
        {pendingItems.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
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
