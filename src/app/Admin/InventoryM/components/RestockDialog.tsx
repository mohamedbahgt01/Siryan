import React, { useState } from "react";
import { X } from "lucide-react";
import { ActionItemData } from "../types/inventory-dashboard";

interface RestockDialogProps {
  isOpen: boolean;
  item: ActionItemData | null;
  onClose: () => void;
  onSubmit: (id: string, data: { quantity: number; supplier: string; expectedDeliveryDate: string }) => void;
}

export function RestockDialog({ isOpen, item, onClose, onSubmit }: RestockDialogProps) {
  const [quantity, setQuantity] = useState<number | "">("");
  const [supplier, setSupplier] = useState("");
  const [expectedDeliveryDate, setExpectedDeliveryDate] = useState("");
  const [error, setError] = useState("");

  if (!isOpen || !item) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!quantity || quantity <= 0) {
      setError("Quantity must be greater than 0");
      return;
    }
    if (!supplier) {
      setError("Supplier is required");
      return;
    }
    if (!expectedDeliveryDate) {
      setError("Expected delivery date is required");
      return;
    }

    onSubmit(item.id, {
      quantity: Number(quantity),
      supplier,
      expectedDeliveryDate
    });

    setQuantity("");
    setSupplier("");
    setExpectedDeliveryDate("");
  };

  const inputClass = "w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--surface-raised)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent outline-none transition-all text-sm";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-[var(--border)]">
          <div>
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">Restock Item</h2>
            <p className="text-sm text-[var(--text-muted)] mt-1">{item.title}</p>
          </div>
          <button onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors self-start">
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
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Supplier</label>
            <input
              type="text"
              value={supplier}
              onChange={(e) => setSupplier(e.target.value)}
              className={inputClass}
              placeholder="Supplier name"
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
              Confirm Restock
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
