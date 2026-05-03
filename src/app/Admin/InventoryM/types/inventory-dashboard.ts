export type ActionItemType = "low-stock" | "maintenance" | "reorder";
export type ActionItemSeverity = "critical" | "warning" | "info";
export type ActionItemStatus = "pending" | "resolved" | "scheduled";

export interface ActionItemData {
  id: string;
  title: string;
  description: string;
  type: ActionItemType;
  severity: ActionItemSeverity;
  status: ActionItemStatus;
}

export type DepartmentStatus = "Optimal" | "Near Limit" | "Over Budget";

export interface DepartmentAllocationData {
  id: string;
  department: string;
  consumablesBudget: number;
  currentValue: number;
  status: DepartmentStatus;
}

export type RequisitionPriority = "Low" | "Medium" | "High" | "Critical";

export interface RequisitionData {
  id: string;
  itemName: string;
  department: string;
  quantity: number;
  priority: RequisitionPriority;
  notes?: string;
  createdAt: string;
}

export interface InventoryMetrics {
  totalItemsTracked: number;
  totalItemsChange: number; // percentage
  criticalLowStock: number;
  equipmentAvailability: number; // percentage
  pendingRequests: number;
}
