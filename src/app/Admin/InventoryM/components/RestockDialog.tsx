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

    // Reset form
    setQuantity("");
    setSupplier("");
    setExpectedDeliveryDate("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Restock Item</h2>
            <p className="text-sm text-gray-500 mt-1">{item.title}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 transition-colors self-start">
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
            <input 
              type="number" 
              value={quantity}
              onChange={(e) => setQuantity(e.target.value ? Number(e.target.value) : "")}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-sm"
              placeholder="0"
              min="1"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Supplier</label>
            <input 
              type="text" 
              value={supplier}
              onChange={(e) => setSupplier(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-sm"
              placeholder="Supplier name"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Expected Delivery Date</label>
            <input 
              type="date" 
              value={expectedDeliveryDate}
              onChange={(e) => setExpectedDeliveryDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-sm"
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
              Confirm Restock
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
