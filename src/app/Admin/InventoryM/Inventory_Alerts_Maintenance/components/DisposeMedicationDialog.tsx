import React, { useState } from "react";
import { X } from "lucide-react";
import { ExpiredMedication } from "../types/inventory-alerts-maintenance";

export interface DisposeMedicationFormData {
  method: string;
  disposedBy: string;
  notes: string;
}

interface DisposeMedicationDialogProps {
  isOpen: boolean;
  item: ExpiredMedication | null;
  onClose: () => void;
  onSubmit: (id: string, data: DisposeMedicationFormData) => void;
}

export function DisposeMedicationDialog({ isOpen, item, onClose, onSubmit }: DisposeMedicationDialogProps) {
  const [method, setMethod] = useState("");
  const [disposedBy, setDisposedBy] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  if (!isOpen || !item) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!method) {
      setError("Disposal method is required");
      return;
    }
    if (!disposedBy) {
      setError("Disposed by is required");
      return;
    }

    onSubmit(item.id, { method, disposedBy, notes });

    setMethod("");
    setDisposedBy("");
    setNotes("");
  };

  const inputClass = "w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--surface-raised)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent outline-none transition-all text-sm";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-fade-in-up">
        <div className="flex items-center justify-between p-6 border-b border-[var(--border)]">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">Dispose Expired Medication</h2>
          <button onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="bg-[var(--accent)]/10 border border-[var(--accent)]/20 p-4 rounded-xl mb-4">
            <h4 className="text-sm font-semibold text-[var(--text-primary)]">{item.medicationName}</h4>
            <p className="text-xs text-[var(--accent)] mt-1">Expired: {item.expiredDate}</p>
          </div>

          {error && (
            <div className="p-3 text-sm text-rose-500 bg-rose-500/10 rounded-lg border border-rose-500/20">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Disposal Method</label>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className={inputClass}
            >
              <option value="">Select...</option>
              <option value="Medical Waste">Medical Waste</option>
              <option value="Return to Supplier">Return to Supplier</option>
              <option value="Controlled Disposal">Controlled Disposal</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Disposed By</label>
            <input
              type="text"
              value={disposedBy}
              onChange={(e) => setDisposedBy(e.target.value)}
              className={inputClass}
              placeholder="e.g. John Doe"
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
              Confirm Disposal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
