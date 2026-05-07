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

    onSubmit(item.id, {
      method,
      disposedBy,
      notes
    });

    // Reset form
    setMethod("");
    setDisposedBy("");
    setNotes("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-fade-in-up">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">Dispose Expired Medication</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl mb-4">
            <h4 className="text-sm font-semibold text-gray-900">{item.medicationName}</h4>
            <p className="text-xs text-rose-500 mt-1">Expired: {item.expiredDate}</p>
          </div>

          {error && (
            <div className="p-3 text-sm text-rose-600 bg-rose-50 rounded-lg border border-rose-100">
              {error}
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Disposal Method</label>
            <select 
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all text-sm bg-white"
            >
              <option value="">Select...</option>
              <option value="Medical Waste">Medical Waste</option>
              <option value="Return to Supplier">Return to Supplier</option>
              <option value="Controlled Disposal">Controlled Disposal</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Disposed By</label>
            <input 
              type="text" 
              value={disposedBy}
              onChange={(e) => setDisposedBy(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all text-sm"
              placeholder="e.g. John Doe"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes (Optional)</label>
            <textarea 
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all text-sm resize-none"
              rows={3}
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
              className="px-4 py-2 text-sm font-medium text-white bg-rose-600 hover:bg-rose-700 rounded-lg transition-colors shadow-sm"
            >
              Confirm Disposal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
