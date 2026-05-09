import React from "react";
import { MapPin } from "lucide-react";
import { LowStockItem as ILowStockItem } from "../types/inventory-alerts-maintenance";

interface LowStockItemProps {
  item: ILowStockItem;
  onOrderRestock: (item: ILowStockItem) => void;
}

export function LowStockItem({ item, onOrderRestock }: LowStockItemProps) {
  const isCritical = item.severity === "critical";
  const isOrdered = item.status === "ordered";

  return (
    <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] py-4 last:border-0 sm:flex-row sm:items-center">
      <div className="flex items-start gap-3">
        <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${isCritical ? 'bg-rose-500' : 'bg-amber-500'}`} />
        <div>
          <h4 className="text-sm font-black text-[var(--text-primary)]">{item.itemName}</h4>
          <div className="mt-1 flex items-center gap-4 text-xs font-medium text-[var(--text-secondary)]">
            <div className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              <span>{item.department}</span>
            </div>
            <div>
              Stock: <span className="font-bold text-amber-700">{item.stock} {item.unit}</span> (Min: {item.minimum})
            </div>
          </div>
        </div>
      </div>
      
      <button
        onClick={() => !isOrdered && onOrderRestock(item)}
        disabled={isOrdered}
        className={`shrink-0 px-4 py-2 text-sm font-medium rounded-full transition-colors ${
          isOrdered 
            ? "bg-slate-100 text-slate-500 cursor-not-allowed" 
            : "bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white shadow-sm"
        }`}
      >
        {isOrdered ? "Ordered" : "Order Restock"}
      </button>
    </div>
  );
}
