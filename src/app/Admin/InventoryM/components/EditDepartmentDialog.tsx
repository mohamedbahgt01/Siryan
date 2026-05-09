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
        <div className="rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/10 p-3 text-sm font-bold text-[var(--accent)]">
          {error}
        </div>
      )}

      <div>
        <label className="mb-1 block text-sm font-bold text-[var(--text-primary)]">
          Department Name
        </label>
        <input
          type="text"
          value={departmentName}
          onChange={(e) => setDepartmentName(e.target.value)}
          className="w-full rounded-2xl border border-[var(--border)] px-3 py-2 text-sm outline-none transition-all focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/10"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-bold text-[var(--text-primary)]">
          Consumables Budget ($)
        </label>
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(e.target.value ? Number(e.target.value) : "")}
          className="w-full rounded-2xl border border-[var(--border)] px-3 py-2 text-sm outline-none transition-all focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/10"
          min="0"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-bold text-[var(--text-primary)]">
          Current Value ($)
        </label>
        <input
          type="number"
          value={currentValue}
          onChange={(e) => setCurrentValue(e.target.value ? Number(e.target.value) : "")}
          className="w-full rounded-2xl border border-[var(--border)] px-3 py-2 text-sm outline-none transition-all focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/10"
          min="0"
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-2xl bg-[var(--surface-raised)] px-4 py-2 text-sm font-black text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-2xl bg-[var(--accent)] px-4 py-2 text-sm font-black text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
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
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] shadow-[0_30px_100px_rgba(7,17,31,0.35)]">
        <div className="flex items-center justify-between border-b border-[var(--border)] p-6">
          <h2 className="text-xl font-black text-[var(--text-primary)]">Edit Allocation</h2>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)]"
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
