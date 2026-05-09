import React from "react";

interface InventoryProgressItemProps {
  name: string;
  unitsLeft: number;
  totalUnits: number;
}

export function InventoryProgressItem({ name, unitsLeft, totalUnits }: InventoryProgressItemProps) {
  const percentage = Math.min(100, Math.max(0, (unitsLeft / totalUnits) * 100));
  
  return (
    <div className="mb-6 last:mb-0">
      <div className="flex justify-between items-center mb-2.5">
        <span className="text-[15px] font-black text-[var(--text-primary)]">{name}</span>
        <span className="text-[13px] font-black text-[var(--accent)]">{unitsLeft} units left</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-raised)]">
        <div className="h-2 rounded-full bg-[var(--accent)]" style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}
