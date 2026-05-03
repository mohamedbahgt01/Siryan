import { DepartmentStatus } from "../types/inventory-dashboard";

export const calculateDepartmentStatus = (currentValue: number, budget: number): DepartmentStatus => {
  if (currentValue >= budget) {
    return "Over Budget";
  }
  const ratio = currentValue / budget;
  if (ratio >= 0.85) {
    return "Near Limit";
  }
  return "Optimal";
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};
