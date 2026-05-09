import React, { useState } from "react";
import { X } from "lucide-react";
import { LowStockItem } from "../types/inventory-alerts-maintenance";

export interface OrderRestockFormData {
  requestedQuantity: number;
  supplier: string;
  priority: string;
  expectedDeliveryDate: string;
  notes: string;
}

interface OrderRestockDialogProps {
  isOpen: boolean;
  item: LowStockItem | null;
  onClose: () => void;
  onSubmit: (id: string, data: OrderRestockFormData) => void;
}

export function OrderRestockDialog({ isOpen, item, onClose, onSubmit }: OrderRestockDialogProps) {
  const [requestedQuantity, setRequestedQuantity] = useState<number | "">("");
  const [supplier, setSupplier] = useState("");
  const [priority, setPriority] = useState("");
  const [expectedDeliveryDate, setExpectedDeliveryDate] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  if (!isOpen || !item) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!requestedQuantity || requestedQuantity <= 0) {
      setError("Requested quantity must be greater than 0");
      return;
    }
    if (!supplier) {
      setError("Supplier is required");
      return;
    }
    if (!priority) {
      setError("Priority is required");
      return;
    }
    if (!expectedDeliveryDate) {
      setError("Expected delivery date is required");
      return;
    }

    onSubmit(item.id, {
      requestedQuantity: Number(requestedQuantity),
      supplier,
      priority,
      expectedDeliveryDate,
      notes
    });

    setRequestedQuantity("");
    setSupplier("");
    setPriority("");
    setExpectedDeliveryDate("");
    setNotes("");
  };

  const inputClass = "w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--surface-raised)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent outline-none transition-all text-sm";
  const readonlyClass = "w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--surface-raised)] text-[var(--text-muted)] text-sm cursor-not-allowed outline-none";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-fade-in-up">
        <div className="flex items-center justify-between p-6 border-b border-[var(--border)]">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">Order Restock</h2>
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
              value={item.itemName}
              readOnly
              className={readonlyClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Quantity</label>
              <input
                type="number"
                value={requestedQuantity}
                onChange={(e) => setRequestedQuantity(e.target.value ? Number(e.target.value) : "")}
                className={inputClass}
                placeholder="0"
                min="1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className={inputClass}
              >
                <option value="">Select...</option>
                <option value="Normal">Normal</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Supplier</label>
            <input
              type="text"
              value={supplier}
              onChange={(e) => setSupplier(e.target.value)}
              className={inputClass}
              placeholder="e.g. MedSupply Co."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Expected Delivery Date</label>
            <input
              type="date"
              value={expectedDeliveryDate}
              onChange={(e) => setExpectedDeliveryDate(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className={inputClass + " resize-none"}
              rows={3}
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
              Confirm Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
