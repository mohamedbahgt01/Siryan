import React, { useState } from "react";
import { X } from "lucide-react";
import { RequisitionData, RequisitionPriority } from "../types/inventory-dashboard";

interface NewRequisitionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<RequisitionData, "id" | "createdAt">) => void;
}

export function NewRequisitionDialog({ isOpen, onClose, onSubmit }: NewRequisitionDialogProps) {
  const [itemName, setItemName] = useState("");
  const [department, setDepartment] = useState("");
  const [quantity, setQuantity] = useState<number | "">("");
  const [priority, setPriority] = useState<RequisitionPriority | "">("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!itemName) {
      setError("Item name is required");
      return;
    }
    if (!department) {
      setError("Department is required");
      return;
    }
    if (!quantity || quantity <= 0) {
      setError("Quantity must be greater than 0");
      return;
    }
    if (!priority) {
      setError("Priority is required");
      return;
    }

    onSubmit({
      itemName,
      department,
      quantity: Number(quantity),
      priority: priority as RequisitionPriority,
      notes
    });

    setItemName("");
    setDepartment("");
    setQuantity("");
    setPriority("");
    setNotes("");
  };

  const inputClass = "w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--surface-raised)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent outline-none transition-all text-sm";
  const selectClass = "w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--surface-raised)] text-[var(--text-primary)] focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent outline-none transition-all text-sm";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-[var(--border)]">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">New Requisition</h2>
          <button onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 text-sm text-rose-500 bg-rose-500/10 rounded-lg border border-rose-500/20">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Item Name</label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className={inputClass}
              placeholder="e.g. Surgical Masks"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Department</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className={selectClass}
            >
              <option value="">Select department...</option>
              <option value="Emergency (ER)">Emergency (ER)</option>
              <option value="Surgery (OR)">Surgery (OR)</option>
              <option value="Intensive Care (ICU)">Intensive Care (ICU)</option>
              <option value="Pharmacy">Pharmacy</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Quantity</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value ? Number(e.target.value) : "")}
                className={inputClass}
                placeholder="0"
                min="1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as RequisitionPriority)}
                className={selectClass}
              >
                <option value="">Select...</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className={inputClass + " resize-none"}
              rows={3}
              placeholder="Any additional details..."
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-[var(--text-secondary)] bg-[var(--surface-raised)] hover:text-[var(--text-primary)] rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors shadow-sm"
            >
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
