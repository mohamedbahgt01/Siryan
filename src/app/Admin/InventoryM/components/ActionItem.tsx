import React from "react";
import { ActionItemData } from "../types/inventory-dashboard";
import { cn } from "@/lib/utils";
import { Wrench, ShoppingCart, Package } from "lucide-react";

interface ActionItemProps {
  item: ActionItemData;
  onActionClick: (item: ActionItemData) => void;
}

export function ActionItem({ item, onActionClick }: ActionItemProps) {
  const isCritical = item.severity === "critical";
  const isWarning = item.severity === "warning";
  
  const getIcon = () => {
    switch (item.type) {
      case "maintenance":
        return <Wrench className="h-4 w-4" />;
      case "low-stock":
      case "reorder":
        return <ShoppingCart className="h-4 w-4" />;
      default:
        return <Package className="h-4 w-4" />;
    }
  };

  const getIconContainerStyle = () => {
    if (isCritical) return "bg-[var(--accent)]/10 text-[var(--accent)]";
    if (isWarning) return "bg-amber-100 text-amber-600";
    return "bg-slate-100 text-slate-600";
  };

  return (
    <div className="mb-3 flex items-center justify-between rounded-2xl border border-[var(--border)] p-4 transition-colors hover:bg-[var(--surface-raised)]/60">
      <div className="flex items-start gap-4">
        <div className={cn("p-2 rounded-lg mt-1 shrink-0", getIconContainerStyle())}>
          {item.type === "maintenance" ? <Package className="h-5 w-5" /> : (isCritical ? <Package className="h-5 w-5" /> : <Package className="h-5 w-5" />)}
        </div>
        <div>
          <h4 className="text-sm font-black text-[var(--text-primary)]">{item.title}</h4>
          <p className={cn(
            "text-xs mt-1 font-medium",
            isCritical ? "text-[var(--accent)]" : isWarning ? "text-amber-600" : "text-[var(--text-secondary)]"
          )}>
            {item.description}
          </p>
        </div>
      </div>
      <button 
        onClick={() => onActionClick(item)}
        className="shrink-0 rounded-xl p-2 text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/10"
        aria-label="Action"
      >
        {getIcon()}
      </button>
    </div>
  );
}
