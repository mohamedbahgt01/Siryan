import { LowStockItem, ExpiredMedication, MaintenanceItem } from "../types/inventory-alerts-maintenance";

export const initialLowStockItems: LowStockItem[] = [
  {
    id: "ls-1",
    itemName: "Propofol (Diprivan) 1% 20ml",
    department: "ICU Dispensary",
    stock: 5,
    unit: "vials",
    minimum: 40,
    severity: "critical",
    status: "pending"
  },
  {
    id: "ls-2",
    itemName: "Epinephrine 1mg/ml Ampules",
    department: "Emergency Dept",
    stock: 12,
    unit: "units",
    minimum: 50,
    severity: "warning",
    status: "pending"
  },
  {
    id: "ls-3",
    itemName: "Saline IV Bags 1L",
    department: "Ward Dispensary",
    stock: 18,
    unit: "units",
    minimum: 100,
    severity: "critical",
    status: "pending"
  },
  {
    id: "ls-4",
    itemName: "Sterile Syringes 10ml",
    department: "Pharmacy Store",
    stock: 35,
    unit: "packs",
    minimum: 120,
    severity: "warning",
    status: "pending"
  }
];

export const initialExpiredMedications: ExpiredMedication[] = [
  {
    id: "em-1",
    medicationName: "Amoxicillin 500mg Caps",
    expiredDate: "Oct 12, 2023",
    status: "pending-disposal"
  },
  {
    id: "em-2",
    medicationName: "Lisinopril 10mg Tabs",
    expiredDate: "Oct 20, 2023",
    status: "pending-disposal"
  }
];

export const initialMaintenanceItems: MaintenanceItem[] = [
  {
    id: "mi-1",
    equipmentName: "Siemens MRI Scanner (3T)",
    location: "Radiology Dept - Room 3",
    status: "overdue",
    statusLabel: "Overdue",
    message: "Annual calibration overdue by 4 days.",
    severity: "critical"
  },
  {
    id: "mi-2",
    equipmentName: "Ventilator V-800",
    location: "ICU - Bed 12",
    status: "due-soon",
    statusLabel: "Due Soon",
    message: "Routine filter replacement due in 2 days.",
    severity: "warning"
  }
];
