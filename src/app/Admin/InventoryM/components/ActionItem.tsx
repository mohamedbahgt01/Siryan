import React from "react";
import { ActionItemData } from "../types/inventory-dashboard";
import { cn } from "@/lib/utils";
import { Wrench, ShoppingCart, AlertTriangle, AlertCircle, Package } from "lucide-react";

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
    if (isCritical) return "bg-rose-100 text-rose-600";
    if (isWarning) return "bg-amber-100 text-amber-600";
    return "bg-gray-100 text-gray-600";
  };

  return (
    <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl mb-3 hover:bg-gray-50 transition-colors">
      <div className="flex items-start gap-4">
        <div className={cn("p-2 rounded-lg mt-1 shrink-0", getIconContainerStyle())}>
          {item.type === "maintenance" ? <Package className="h-5 w-5" /> : (isCritical ? <Package className="h-5 w-5" /> : <Package className="h-5 w-5" />)}
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-900">{item.title}</h4>
          <p className={cn(
            "text-xs mt-1 font-medium",
            isCritical ? "text-rose-500" : isWarning ? "text-amber-600" : "text-gray-500"
          )}>
            {item.description}
          </p>
        </div>
      </div>
      <button 
        onClick={() => onActionClick(item)}
        className="p-2 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors shrink-0"
        aria-label="Action"
      >
        {getIcon()}
      </button>
    </div>
  );
}
