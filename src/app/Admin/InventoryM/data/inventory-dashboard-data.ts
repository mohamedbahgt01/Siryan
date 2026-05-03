import { ActionItemData, DepartmentAllocationData } from "../types/inventory-dashboard";

export const initialActionItems: ActionItemData[] = [
  {
    id: "act-1",
    title: "Saline IV Bag...",
    description: "Stock at 5% (12 units)",
    type: "low-stock",
    severity: "critical",
    status: "pending",
  },
  {
    id: "act-2",
    title: "N95 Respirat...",
    description: "Stock at 8% (45 boxes)",
    type: "low-stock",
    severity: "critical",
    status: "pending",
  },
  {
    id: "act-3",
    title: "Defibrillator ...",
    description: "Scheduled Maintenance Due",
    type: "maintenance",
    severity: "warning",
    status: "pending",
  },
  {
    id: "act-4",
    title: "Surgical Glov...",
    description: "Reorder point reached (500)",
    type: "reorder",
    severity: "info",
    status: "pending",
  },
  {
    id: "act-5",
    title: "Syringes (10ml)",
    description: "Stock at 15% (300 units)",
    type: "low-stock",
    severity: "warning",
    status: "pending",
  },
  {
    id: "act-6",
    title: "Ultrasound Machine",
    description: "Calibration needed",
    type: "maintenance",
    severity: "info",
    status: "pending",
  }
];

export const initialDepartmentAllocations: DepartmentAllocationData[] = [
  {
    id: "dept-1",
    department: "Emergency (ER)",
    consumablesBudget: 125000,
    currentValue: 112450,
    status: "Optimal",
  },
  {
    id: "dept-2",
    department: "Surgery (OR)",
    consumablesBudget: 250000,
    currentValue: 210800,
    status: "Optimal",
  },
  {
    id: "dept-3",
    department: "Intensive Care (ICU)",
    consumablesBudget: 180000,
    currentValue: 178900,
    status: "Near Limit",
  },
];

export const monthlyChartData = [
  { name: "Jan", value: 5000 },
  { name: "Feb", value: 6200 },
  { name: "Mar", value: 5400 },
  { name: "Apr", value: 7400 },
  { name: "May", value: 6600 },
  { name: "Jun", value: 8600 },
  { name: "Jul", value: 9400 },
];

export const weeklyChartData = [
  { name: "Week 1", value: 1800 },
  { name: "Week 2", value: 2400 },
  { name: "Week 3", value: 2100 },
  { name: "Week 4", value: 2900 },
];
