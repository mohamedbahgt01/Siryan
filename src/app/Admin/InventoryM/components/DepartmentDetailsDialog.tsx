import React from "react";
import { X } from "lucide-react";
import { DepartmentAllocationData } from "../types/inventory-dashboard";
import { formatCurrency } from "../utils/inventory-dashboard-helpers";
import { StatusBadge } from "./StatusBadge";

interface DepartmentDetailsDialogProps {
  isOpen: boolean;
  department: DepartmentAllocationData | null;
  onClose: () => void;
}

export function DepartmentDetailsDialog({ isOpen, department, onClose }: DepartmentDetailsDialogProps) {
  if (!isOpen || !department) return null;

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Optimal": return "success";
      case "Near Limit": return "warning";
      case "Over Budget": return "danger";
      default: return "default";
    }
  };

  const usagePercentage = Math.min(100, Math.round((department.currentValue / department.consumablesBudget) * 100));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">Department Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Department Name</h3>
            <p className="text-lg font-semibold text-gray-900">{department.department}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Budget</h3>
              <p className="text-xl font-bold text-gray-900">{formatCurrency(department.consumablesBudget)}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Current Value</h3>
              <p className="text-xl font-bold text-gray-900">{formatCurrency(department.currentValue)}</p>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-medium text-gray-700">Budget Usage</h3>
              <span className="text-sm font-semibold text-gray-900">{usagePercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className={`h-2.5 rounded-full ${
                  usagePercentage >= 100 ? 'bg-rose-500' : 
                  usagePercentage >= 85 ? 'bg-amber-500' : 'bg-teal-500'
                }`}
                style={{ width: `${usagePercentage}%` }}
              ></div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">Status</h3>
            <StatusBadge status={department.status} variant={getStatusVariant(department.status)} />
          </div>
        </div>
        
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors shadow-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
