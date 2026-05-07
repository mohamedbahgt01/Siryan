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
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#E8E2D8] bg-white shadow-[0_18px_50px_rgba(23,40,58,0.07)]">
      <div className="flex items-start justify-between border-b border-[#E8E2D8] p-6">
        <div className="flex items-center gap-4">
          <div className="shrink-0 rounded-2xl bg-[#D4145A]/10 p-3 text-[#D4145A]">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-[#17283A]">Critical Low Stock</h3>
            <p className="text-sm font-medium text-[#64748B]">Pharmacy & Ward Dispensaries</p>
          </div>
        </div>
        {count > 0 && (
          <div className="shrink-0 rounded-full bg-[#D4145A]/10 px-3 py-1 text-xs font-black text-[#D4145A]">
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
