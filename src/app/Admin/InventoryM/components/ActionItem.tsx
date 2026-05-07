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
    if (isCritical) return "bg-[#D4145A]/10 text-[#D4145A]";
    if (isWarning) return "bg-amber-100 text-amber-600";
    return "bg-slate-100 text-slate-600";
  };

  return (
    <div className="mb-3 flex items-center justify-between rounded-2xl border border-[#E8E2D8] p-4 transition-colors hover:bg-[#FAF7EF]/60">
      <div className="flex items-start gap-4">
        <div className={cn("p-2 rounded-lg mt-1 shrink-0", getIconContainerStyle())}>
          {item.type === "maintenance" ? <Package className="h-5 w-5" /> : (isCritical ? <Package className="h-5 w-5" /> : <Package className="h-5 w-5" />)}
        </div>
        <div>
          <h4 className="text-sm font-black text-[#17283A]">{item.title}</h4>
          <p className={cn(
            "text-xs mt-1 font-medium",
            isCritical ? "text-[#D4145A]" : isWarning ? "text-amber-600" : "text-[#64748B]"
          )}>
            {item.description}
          </p>
        </div>
      </div>
      <button 
        onClick={() => onActionClick(item)}
        className="shrink-0 rounded-xl p-2 text-[#008B8B] transition-colors hover:bg-[#00A6A6]/10"
        aria-label="Action"
      >
        {getIcon()}
      </button>
    </div>
  );
}
