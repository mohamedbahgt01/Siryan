import React from "react";
import { AlertTriangle } from "lucide-react";
import { LowStockItem as ILowStockItem } from "../types/inventory-alerts-maintenance";
import { LowStockItem } from "./LowStockItem";
import { EmptyState } from "./EmptyState";

interface CriticalLowStockCardProps {
  items: ILowStockItem[];
  onOrderRestock: (item: ILowStockItem) => void;
}

export function CriticalLowStockCard({ items, onOrderRestock }: CriticalLowStockCardProps) {
  const pendingItems = items.filter(i => i.status === "pending");
  const count = pendingItems.length;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
      <div className="p-6 border-b border-gray-100 flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-rose-50 text-rose-500 p-3 rounded-full shrink-0">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">Critical Low Stock</h3>
            <p className="text-sm text-gray-500">Pharmacy & Ward Dispensaries</p>
          </div>
        </div>
        {count > 0 && (
          <div className="bg-rose-100 text-rose-800 px-3 py-1 rounded-full text-xs font-semibold shrink-0">
            {count} {count === 1 ? 'Item' : 'Items'}
          </div>
        )}
      </div>

      <div className="p-6 flex-1 overflow-y-auto">
        {pendingItems.length === 0 ? (
          <EmptyState 
            title="Stock levels optimal" 
            description="No critical low stock items pending."
          />
        ) : (
          <div className="flex flex-col">
            {pendingItems.map(item => (
              <LowStockItem 
                key={item.id} 
                item={item} 
                onOrderRestock={onOrderRestock} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
