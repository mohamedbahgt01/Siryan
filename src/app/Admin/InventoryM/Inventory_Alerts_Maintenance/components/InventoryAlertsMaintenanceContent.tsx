"use client";

import React, { useState, useMemo } from "react";
import { Download, Search } from "lucide-react";
import { 
  LowStockItem, 
  ExpiredMedication, 
  MaintenanceItem 
} from "../types/inventory-alerts-maintenance";
import { 
  initialLowStockItems, 
  initialExpiredMedications, 
  initialMaintenanceItems 
} from "../data/inventory-alerts-maintenance-data";
import { 
  calculateAffectedDepartments, 
  getPendingLowStockItems, 
  getPendingExpiredMedications, 
  getPendingMaintenanceItems,
  downloadCsvReport 
} from "../utils/inventory-alerts-maintenance-helpers";

import { CriticalLowStockCard } from "./CriticalLowStockCard";
import { ExpiredMedicationsCard } from "./ExpiredMedicationsCard";
import { EquipmentMaintenanceSection } from "./EquipmentMaintenanceSection";
import { OrderRestockDialog } from "./OrderRestockDialog";
import { DisposeMedicationDialog } from "./DisposeMedicationDialog";
import { ScheduleServiceDialog } from "./ScheduleServiceDialog";
import type { OrderRestockFormData } from "./OrderRestockDialog";
import type { DisposeMedicationFormData } from "./DisposeMedicationDialog";
import type { ScheduleServiceFormData } from "./ScheduleServiceDialog";

export function InventoryAlertsMaintenanceContent() {
  const [searchQuery, setSearchQuery] = useState("");
  
  // State
  const [lowStockItems, setLowStockItems] = useState<LowStockItem[]>(initialLowStockItems);
  const [expiredMeds, setExpiredMeds] = useState<ExpiredMedication[]>(initialExpiredMedications);
  const [maintenanceItems, setMaintenanceItems] = useState<MaintenanceItem[]>(initialMaintenanceItems);
  
  // Dialog state
  const [restockItem, setRestockItem] = useState<LowStockItem | null>(null);
  const [disposeItem, setDisposeItem] = useState<ExpiredMedication | null>(null);
  const [scheduleItem, setScheduleItem] = useState<MaintenanceItem | null>(null);
  
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Filtered data based on search
  const filteredLowStock = useMemo(() => {
    if (!searchQuery) return lowStockItems;
    const lower = searchQuery.toLowerCase();
    return lowStockItems.filter(i => 
      i.itemName.toLowerCase().includes(lower) || 
      i.department.toLowerCase().includes(lower)
    );
  }, [lowStockItems, searchQuery]);

  const filteredExpiredMeds = useMemo(() => {
    if (!searchQuery) return expiredMeds;
    const lower = searchQuery.toLowerCase();
    return expiredMeds.filter(i => 
      i.medicationName.toLowerCase().includes(lower)
    );
  }, [expiredMeds, searchQuery]);

  const filteredMaintenance = useMemo(() => {
    if (!searchQuery) return maintenanceItems;
    const lower = searchQuery.toLowerCase();
    return maintenanceItems.filter(i => 
      i.equipmentName.toLowerCase().includes(lower) || 
      i.location.toLowerCase().includes(lower)
    );
  }, [maintenanceItems, searchQuery]);

  // Derived values
  const affectedDepartmentsCount = useMemo(() => {
    return calculateAffectedDepartments(lowStockItems, maintenanceItems);
  }, [lowStockItems, maintenanceItems]);

  // Handlers
  const handleOrderRestock = (id: string, _data: OrderRestockFormData) => {
    void _data;
    setLowStockItems(prev => prev.map(item => 
      item.id === id ? { ...item, status: "ordered" } : item
    ));
    setRestockItem(null);
    showToast("Restock order placed successfully.");
  };

  const handleDisposeMedication = (id: string, _data: DisposeMedicationFormData) => {
    void _data;
    setExpiredMeds(prev => prev.map(item => 
      item.id === id ? { ...item, status: "disposed" } : item
    ));
    setDisposeItem(null);
    showToast("Medication marked for disposal.");
  };

  const handleScheduleService = (id: string, _data: ScheduleServiceFormData) => {
    void _data;
    setMaintenanceItems(prev => prev.map(item => 
      item.id === id ? { ...item, status: "scheduled", statusLabel: "Scheduled" } : item
    ));
    setScheduleItem(null);
    showToast("Maintenance service scheduled successfully.");
  };

  const handleExportReport = () => {
    const pendingLowStock = getPendingLowStockItems(lowStockItems);
    const pendingExpired = getPendingExpiredMedications(expiredMeds);
    const pendingMaintenance = getPendingMaintenanceItems(maintenanceItems);
    
    downloadCsvReport(pendingLowStock, pendingExpired, pendingMaintenance);
    showToast("Report exported successfully.");
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-10">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed right-4 top-4 z-50 rounded-2xl bg-[#059669] px-4 py-3 text-sm font-bold text-white shadow-[0_18px_50px_rgba(23,40,58,0.18)] animate-in fade-in slide-in-from-top-4">
          {toastMessage}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[var(--accent)]">
            Risk Control
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-[var(--text-primary)] ">Inventory Alerts & Maintenance</h1>
          <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">Requires immediate attention across {affectedDepartmentsCount} departments.</p>
        </div>
        <button 
          onClick={handleExportReport}
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-black text-[var(--text-primary)] shadow-sm transition-colors hover:border-[var(--accent)]/30 hover:bg-[var(--surface-raised)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <Download className="h-4 w-4" />
          Export Report
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
        <input 
          type="text"
          placeholder="Search items, medications, equipment..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-10 pr-4 text-sm font-medium text-[var(--text-primary)] shadow-sm outline-none transition-all placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/10"
        />
      </div>

      {/* Top Grid - Low Stock and Expired Meds */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-[400px]">
          <CriticalLowStockCard 
            items={filteredLowStock} 
            onOrderRestock={setRestockItem} 
          />
        </div>
        <div className="h-[400px]">
          <ExpiredMedicationsCard 
            items={filteredExpiredMeds} 
            onDispose={setDisposeItem} 
          />
        </div>
      </div>

      {/* Bottom Section - Maintenance */}
      <EquipmentMaintenanceSection 
        items={filteredMaintenance} 
        onScheduleService={setScheduleItem} 
      />

      {/* Dialogs */}
      <OrderRestockDialog 
        isOpen={!!restockItem}
        item={restockItem}
        onClose={() => setRestockItem(null)}
        onSubmit={handleOrderRestock}
      />

      <DisposeMedicationDialog 
        isOpen={!!disposeItem}
        item={disposeItem}
        onClose={() => setDisposeItem(null)}
        onSubmit={handleDisposeMedication}
      />

      <ScheduleServiceDialog 
        isOpen={!!scheduleItem}
        item={scheduleItem}
        onClose={() => setScheduleItem(null)}
        onSubmit={handleScheduleService}
      />
    </div>
  );
}
