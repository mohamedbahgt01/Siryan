"use client";

import React, { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { 
  Plus, 
  Search, 
  Box, 
  AlertTriangle, 
  Activity, 
  ClipboardList 
} from "lucide-react";

import { 
  ActionItemData, 
  DepartmentAllocationData, 
  RequisitionData,
  InventoryMetrics
} from "../types/inventory-dashboard";
import { 
  initialActionItems, 
  initialDepartmentAllocations 
} from "../data/inventory-dashboard-data";

import { MetricCard } from "./MetricCard";
import { StockConsumptionCard } from "./StockConsumptionCard";
import { ActionRequiredCard } from "./ActionRequiredCard";
import { DepartmentAllocationTable } from "./DepartmentAllocationTable";
import { NewRequisitionDialog } from "./NewRequisitionDialog";
import { RestockDialog } from "./RestockDialog";
import { MaintenanceDialog } from "./MaintenanceDialog";
import { DepartmentDetailsDialog } from "./DepartmentDetailsDialog";
import { EditDepartmentDialog } from "./EditDepartmentDialog";

export function InventoryOverviewContent() {
  const [searchQuery, setSearchQuery] = useState("");
  
  // State
  const [actionItems, setActionItems] = useState<ActionItemData[]>(initialActionItems);
  const [departments, setDepartments] = useState<DepartmentAllocationData[]>(initialDepartmentAllocations);
  const [requisitions, setRequisitions] = useState<RequisitionData[]>([]);
  
  // Dialog State
  const [isNewRequisitionOpen, setIsNewRequisitionOpen] = useState(false);
  
  const [restockItem, setRestockItem] = useState<ActionItemData | null>(null);
  const [maintenanceItem, setMaintenanceItem] = useState<ActionItemData | null>(null);
  
  const [viewDepartment, setViewDepartment] = useState<DepartmentAllocationData | null>(null);
  const [editDepartment, setEditDepartment] = useState<DepartmentAllocationData | null>(null);
  
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Derived calculations
  const pendingRequestsCount = useMemo(() => {
    // Starting with a base number from mockup: 156, and add new ones
    return 156 + requisitions.length;
  }, [requisitions]);

  const criticalLowStockCount = useMemo(() => {
    return actionItems.filter(item => item.severity === "critical" && item.status === "pending").length;
  }, [actionItems]);

  const metrics: InventoryMetrics = {
    totalItemsTracked: 14285, // Static from mockup
    totalItemsChange: 1.2,
    criticalLowStock: criticalLowStockCount > 0 ? criticalLowStockCount : 24, // Use calculated or mock baseline
    equipmentAvailability: 92, // Static from mockup
    pendingRequests: pendingRequestsCount,
  };

  // Filtered data
  const filteredActionItems = useMemo(() => {
    if (!searchQuery) return actionItems;
    const lowerQuery = searchQuery.toLowerCase();
    return actionItems.filter(item => 
      item.title.toLowerCase().includes(lowerQuery) || 
      item.description.toLowerCase().includes(lowerQuery)
    );
  }, [actionItems, searchQuery]);

  const filteredDepartments = useMemo(() => {
    if (!searchQuery) return departments;
    const lowerQuery = searchQuery.toLowerCase();
    return departments.filter(dept => 
      dept.department.toLowerCase().includes(lowerQuery)
    );
  }, [departments, searchQuery]);

  // Handlers
  const handleActionClick = useCallback((item: ActionItemData) => {
    if (item.type === "maintenance") {
      setMaintenanceItem(item);
    } else {
      setRestockItem(item);
    }
  }, []);

  const handleRestockSubmit = (id: string, data: { quantity: number; supplier: string; expectedDeliveryDate: string }) => {
    void data;
    setActionItems(prev => prev.map(item => 
      item.id === id ? { ...item, status: "resolved" } : item
    ));
    setRestockItem(null);
    showToast("Item successfully restocked.");
  };

  const handleMaintenanceSubmit = (id: string, data: { assignedTechnician: string; scheduledDate: string; notes: string }) => {
    void data;
    setActionItems(prev => prev.map(item => 
      item.id === id ? { ...item, status: "scheduled" } : item
    ));
    setMaintenanceItem(null);
    showToast("Maintenance scheduled successfully.");
  };

  const handleNewRequisitionSubmit = (data: Omit<RequisitionData, "id" | "createdAt">) => {
    const newReq: RequisitionData = {
      ...data,
      id: `req-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setRequisitions(prev => [newReq, ...prev]);
    setIsNewRequisitionOpen(false);
    showToast("Requisition created successfully.");
  };

  const handleEditDepartmentSubmit = (id: string, data: Partial<DepartmentAllocationData>) => {
    setDepartments(prev => prev.map(dept => 
      dept.id === id ? { ...dept, ...data } : dept
    ));
    setEditDepartment(null);
    showToast("Department allocation updated.");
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
            Supply Chain
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-[var(--text-primary)] ">Inventory Overview</h1>
          <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">Real-time tracking of medical supplies and equipment availability.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link 
            href="/Admin/InventoryM/Inventory_Alerts_Maintenance"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-black text-[var(--text-primary)] shadow-sm transition-colors hover:border-[var(--accent)]/30 hover:bg-[var(--surface-raised)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            View Alerts & Maintenance
          </Link>
          <button 
            onClick={() => setIsNewRequisitionOpen(true)}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-[var(--accent)] px-4 py-2 text-sm font-black text-white shadow-[0_16px_36px_rgba(212,20,90,0.25)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <Plus className="h-4 w-4" />
            New Requisition
          </button>
        </div>
      </div>

      {/* Search Bar - Optional local search if topbar search isn't connected */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
        <input 
          type="text"
          placeholder="Search supplies, equipment..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-10 pr-4 text-sm font-medium text-[var(--text-primary)] shadow-sm outline-none transition-all placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/10"
        />
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Items Tracked" 
          value="14,285" 
          subtext="+1.2% from last week" 
          icon={<Box className="h-5 w-5" />} 
          trend="up"
        />
        <MetricCard 
          title="Critical Low Stock" 
          value={metrics.criticalLowStock} 
          subtext="Requires immediate action" 
          icon={<AlertTriangle className="h-5 w-5" />} 
          alert={true}
        />
        <MetricCard 
          title="Equipment Availability" 
          value={`${metrics.equipmentAvailability}%`} 
          subtext="Operational status" 
          icon={<Activity className="h-5 w-5" />} 
        />
        <MetricCard 
          title="Pending Requests" 
          value={metrics.pendingRequests} 
          subtext="Awaiting approval" 
          icon={<ClipboardList className="h-5 w-5" />} 
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Chart */}
        <div className="lg:col-span-2 flex flex-col h-[450px]">
          <StockConsumptionCard />
        </div>
        
        {/* Right Column - Actions */}
        <div className="lg:col-span-1 flex flex-col h-[450px]">
          <ActionRequiredCard 
            items={filteredActionItems} 
            onActionClick={handleActionClick} 
          />
        </div>
      </div>

      {/* Department Allocation */}
      <div>
        <DepartmentAllocationTable 
          data={filteredDepartments} 
          onViewDetails={setViewDepartment}
          onEditAllocation={setEditDepartment}
        />
      </div>

      {/* Dialogs */}
      <NewRequisitionDialog 
        isOpen={isNewRequisitionOpen} 
        onClose={() => setIsNewRequisitionOpen(false)}
        onSubmit={handleNewRequisitionSubmit}
      />
      
      <RestockDialog 
        isOpen={!!restockItem}
        item={restockItem}
        onClose={() => setRestockItem(null)}
        onSubmit={handleRestockSubmit}
      />

      <MaintenanceDialog 
        isOpen={!!maintenanceItem}
        item={maintenanceItem}
        onClose={() => setMaintenanceItem(null)}
        onSubmit={handleMaintenanceSubmit}
      />

      <DepartmentDetailsDialog 
        isOpen={!!viewDepartment}
        department={viewDepartment}
        onClose={() => setViewDepartment(null)}
      />

      <EditDepartmentDialog 
        isOpen={!!editDepartment}
        department={editDepartment}
        onClose={() => setEditDepartment(null)}
        onSubmit={handleEditDepartmentSubmit}
      />
    </div>
  );
}
