export type Severity = "critical" | "warning" | "info" | "normal";
export type AlertStatus = "pending" | "ordered" | "resolved";
export type ExpiredStatus = "pending-disposal" | "disposed";
export type MaintenanceStatus = "overdue" | "due-soon" | "scheduled" | "completed";

export interface LowStockItem {
  id: string;
  itemName: string;
  department: string;
  stock: number;
  unit: string;
  minimum: number;
  severity: Severity;
  status: AlertStatus;
}

export interface ExpiredMedication {
  id: string;
  medicationName: string;
  expiredDate: string; // ISO string or simple string
  status: ExpiredStatus;
}

export interface MaintenanceItem {
  id: string;
  equipmentName: string;
  location: string;
  status: MaintenanceStatus;
  statusLabel: string;
  message: string;
  severity: Severity;
}

export interface RestockOrder {
  id: string;
  itemId: string;
  requestedQuantity: number;
  supplier: string;
  priority: string;
  expectedDeliveryDate: string;
  notes?: string;
  orderedAt: string;
}

export interface DisposalRecord {
  id: string;
  medicationId: string;
  method: string;
  disposedBy: string;
  notes?: string;
  disposedAt: string;
}

export interface ServiceRecord {
  id: string;
  equipmentId: string;
  assignedTechnician: string;
  serviceDate: string;
  serviceType: string;
  priority: string;
  notes?: string;
  scheduledAt: string;
}

export interface ExportReportRow {
  Type: string;
  ItemName: string;
  Status: string;
  Details: string;
}
