import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { DepartmentAllocationData } from "../types/inventory-dashboard";
import { calculateDepartmentStatus } from "../utils/inventory-dashboard-helpers";

interface EditDepartmentDialogProps {
  isOpen: boolean;
  department: DepartmentAllocationData | null;
  onClose: () => void;
  onSubmit: (id: string, data: Partial<DepartmentAllocationData>) => void;
}

export function EditDepartmentDialog({ isOpen, department, onClose, onSubmit }: EditDepartmentDialogProps) {
  const [departmentName, setDepartmentName] = useState("");
  const [budget, setBudget] = useState<number | "">("");
  const [currentValue, setCurrentValue] = useState<number | "">("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (department && isOpen) {
      setDepartmentName(department.department);
      setBudget(department.consumablesBudget);
      setCurrentValue(department.currentValue);
      setError("");
    }
  }, [department, isOpen]);

  if (!isOpen || !department) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!departmentName) {
      setError("Department name is required");
      return;
    }
    if (budget === "" || budget < 0) {
      setError("Budget must be a valid positive number");
      return;
    }
    if (currentValue === "" || currentValue < 0) {
      setError("Current value must be a valid positive number");
      return;
    }

    const numBudget = Number(budget);
    const numCurrentValue = Number(currentValue);

    const newStatus = calculateDepartmentStatus(numCurrentValue, numBudget);

    onSubmit(department.id, {
      department: departmentName,
      consumablesBudget: numBudget,
      currentValue: numCurrentValue,
      status: newStatus
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">Edit Allocation</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 text-sm text-rose-600 bg-rose-50 rounded-lg border border-rose-100">
              {error}
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department Name</label>
            <input 
              type="text" 
              value={departmentName}
              onChange={(e) => setDepartmentName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-sm"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Consumables Budget ($)</label>
            <input 
              type="number" 
              value={budget}
              onChange={(e) => setBudget(e.target.value ? Number(e.target.value) : "")}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-sm"
              min="0"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Current Value ($)</label>
            <input 
              type="number" 
              value={currentValue}
              onChange={(e) => setCurrentValue(e.target.value ? Number(e.target.value) : "")}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-sm"
              min="0"
            />
          </div>
          
          <div className="pt-4 flex justify-end gap-3">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors shadow-sm"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
