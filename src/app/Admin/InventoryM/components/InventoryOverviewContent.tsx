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
import { cn } from "@/lib/utils";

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
import { calculateDepartmentStatus } from "../utils/inventory-dashboard-helpers";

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
    setActionItems(prev => prev.map(item => 
      item.id === id ? { ...item, status: "resolved" } : item
    ));
    setRestockItem(null);
    showToast("Item successfully restocked.");
  };

  const handleMaintenanceSubmit = (id: string, data: { assignedTechnician: string; scheduledDate: string; notes: string }) => {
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
    <div className="space-y-6 max-w-[1600px] mx-auto pb-10">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-teal-600 text-white px-4 py-3 rounded-xl shadow-lg font-medium text-sm animate-in fade-in slide-in-from-top-4">
          {toastMessage}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Inventory Overview</h1>
          <p className="text-gray-500 mt-1">Real-time tracking of medical supplies and equipment availability.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link 
            href="/Admin/InventoryM/Inventory_Alerts_Maintenance"
            className="inline-flex items-center justify-center px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors shadow-sm gap-2 whitespace-nowrap"
          >
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            View Alerts & Maintenance
          </Link>
          <button 
            onClick={() => setIsNewRequisitionOpen(true)}
            className="inline-flex items-center justify-center px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm gap-2 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            New Requisition
          </button>
        </div>
      </div>

      {/* Search Bar - Optional local search if topbar search isn't connected */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
        <input 
          type="text"
          placeholder="Search supplies, equipment..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-sm bg-white shadow-sm"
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
