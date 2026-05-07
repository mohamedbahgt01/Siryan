import React, { useState } from "react";
import { X } from "lucide-react";
import { DepartmentAllocationData } from "../types/inventory-dashboard";
import { calculateDepartmentStatus } from "../utils/inventory-dashboard-helpers";

interface EditDepartmentDialogProps {
  isOpen: boolean;
  department: DepartmentAllocationData | null;
  onClose: () => void;
  onSubmit: (id: string, data: Partial<DepartmentAllocationData>) => void;
}

interface EditDepartmentFormProps {
  department: DepartmentAllocationData;
  onClose: () => void;
  onSubmit: (id: string, data: Partial<DepartmentAllocationData>) => void;
}

function EditDepartmentForm({
  department,
  onClose,
  onSubmit,
}: EditDepartmentFormProps) {
  const [departmentName, setDepartmentName] = useState(department.department);
  const [budget, setBudget] = useState<number | "">(department.consumablesBudget);
  const [currentValue, setCurrentValue] = useState<number | "">(department.currentValue);
  const [error, setError] = useState("");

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
      status: newStatus,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6">
      {error && (
        <div className="rounded-2xl border border-[#D4145A]/20 bg-[#D4145A]/10 p-3 text-sm font-bold text-[#D4145A]">
          {error}
        </div>
      )}

      <div>
        <label className="mb-1 block text-sm font-bold text-[#17283A]">
          Department Name
        </label>
        <input
          type="text"
          value={departmentName}
          onChange={(e) => setDepartmentName(e.target.value)}
          className="w-full rounded-2xl border border-[#E8E2D8] px-3 py-2 text-sm outline-none transition-all focus:border-[#D4145A] focus:ring-4 focus:ring-[#D4145A]/10"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-bold text-[#17283A]">
          Consumables Budget ($)
        </label>
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(e.target.value ? Number(e.target.value) : "")}
          className="w-full rounded-2xl border border-[#E8E2D8] px-3 py-2 text-sm outline-none transition-all focus:border-[#D4145A] focus:ring-4 focus:ring-[#D4145A]/10"
          min="0"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-bold text-[#17283A]">
          Current Value ($)
        </label>
        <input
          type="number"
          value={currentValue}
          onChange={(e) => setCurrentValue(e.target.value ? Number(e.target.value) : "")}
          className="w-full rounded-2xl border border-[#E8E2D8] px-3 py-2 text-sm outline-none transition-all focus:border-[#D4145A] focus:ring-4 focus:ring-[#D4145A]/10"
          min="0"
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-2xl bg-[#FAF7EF] px-4 py-2 text-sm font-black text-[#64748B] transition-colors hover:text-[#17283A]"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-2xl bg-[#D4145A] px-4 py-2 text-sm font-black text-white shadow-sm transition-colors hover:bg-[#A9154D]"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
}

export function EditDepartmentDialog({
  isOpen,
  department,
  onClose,
  onSubmit,
}: EditDepartmentDialogProps) {
  if (!isOpen || !department) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#07111F]/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#E8E2D8] bg-white shadow-[0_30px_100px_rgba(7,17,31,0.35)]">
        <div className="flex items-center justify-between border-b border-[#E8E2D8] p-6">
          <h2 className="text-xl font-black text-[#17283A]">Edit Allocation</h2>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-[#64748B] transition-colors hover:bg-[#FAF7EF] hover:text-[#17283A]"
            aria-label="Close edit allocation dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <EditDepartmentForm
          key={department.id}
          department={department}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      </div>
    </div>
  );
}
