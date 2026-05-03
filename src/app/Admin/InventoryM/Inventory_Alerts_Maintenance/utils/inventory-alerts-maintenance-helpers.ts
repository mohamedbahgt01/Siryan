import { LowStockItem, ExpiredMedication, MaintenanceItem, ExportReportRow } from "../types/inventory-alerts-maintenance";

export const calculateAffectedDepartments = (lowStock: LowStockItem[], maintenance: MaintenanceItem[]): number => {
  const departments = new Set<string>();
  
  lowStock.forEach(item => {
    if (item.status === "pending") {
      departments.add(item.department);
    }
  });
  
  maintenance.forEach(item => {
    if (item.status === "overdue" || item.status === "due-soon") {
      departments.add(item.location);
    }
  });

  return departments.size;
};

export const getPendingLowStockItems = (items: LowStockItem[]): LowStockItem[] => {
  return items.filter(item => item.status === "pending");
};

export const getPendingExpiredMedications = (items: ExpiredMedication[]): ExpiredMedication[] => {
  return items.filter(item => item.status === "pending-disposal");
};

export const getPendingMaintenanceItems = (items: MaintenanceItem[]): MaintenanceItem[] => {
  return items.filter(item => item.status === "overdue" || item.status === "due-soon");
};

export const downloadCsvReport = (
  lowStock: LowStockItem[],
  expiredMeds: ExpiredMedication[],
  maintenance: MaintenanceItem[]
) => {
  const rows: ExportReportRow[] = [];

  // Low Stock
  lowStock.forEach(item => {
    rows.push({
      Type: "Low Stock",
      ItemName: item.itemName,
      Status: item.status,
      Details: `Stock: ${item.stock} ${item.unit} (Min: ${item.minimum}) - Dept: ${item.department}`
    });
  });

  // Expired Meds
  expiredMeds.forEach(item => {
    rows.push({
      Type: "Expired Medication",
      ItemName: item.medicationName,
      Status: item.status,
      Details: `Expired: ${item.expiredDate}`
    });
  });

  // Maintenance
  maintenance.forEach(item => {
    rows.push({
      Type: "Equipment Maintenance",
      ItemName: item.equipmentName,
      Status: item.status,
      Details: `Location: ${item.location} - Message: ${item.message}`
    });
  });

  if (rows.length === 0) {
    rows.push({
      Type: "Empty Report",
      ItemName: "N/A",
      Status: "N/A",
      Details: "No items to report."
    });
  }

  const csvContent = [
    ["Type", "ItemName", "Status", "Details"],
    ...rows.map(r => [`"${r.Type}"`, `"${r.ItemName}"`, `"${r.Status}"`, `"${r.Details}"`])
  ]
    .map(e => e.join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", "inventory-alerts-maintenance-report.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
