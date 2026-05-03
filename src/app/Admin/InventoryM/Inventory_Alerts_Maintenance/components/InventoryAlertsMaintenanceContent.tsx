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
  const handleOrderRestock = (id: string, data: any) => {
    setLowStockItems(prev => prev.map(item => 
      item.id === id ? { ...item, status: "ordered" } : item
    ));
    setRestockItem(null);
    showToast("Restock order placed successfully.");
  };

  const handleDisposeMedication = (id: string, data: any) => {
    setExpiredMeds(prev => prev.map(item => 
      item.id === id ? { ...item, status: "disposed" } : item
    ));
    setDisposeItem(null);
    showToast("Medication marked for disposal.");
  };

  const handleScheduleService = (id: string, data: any) => {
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
    <div className="space-y-6 max-w-[1600px] mx-auto pb-10">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-teal-700 text-white px-4 py-3 rounded-xl shadow-lg font-medium text-sm animate-in fade-in slide-in-from-top-4">
          {toastMessage}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Inventory Alerts & Maintenance</h1>
          <p className="text-gray-500 mt-1">Requires immediate attention across {affectedDepartmentsCount} departments.</p>
        </div>
        <button 
          onClick={handleExportReport}
          className="inline-flex items-center justify-center px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors shadow-sm gap-2 whitespace-nowrap"
        >
          <Download className="h-4 w-4" />
          Export Report
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
        <input 
          type="text"
          placeholder="Search items, medications, equipment..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-sm bg-white shadow-sm"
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
