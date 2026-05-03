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
        <span className="text-[15px] font-semibold text-gray-800">{name}</span>
        <span className="text-[13px] font-bold text-[#b24d4d]">{unitsLeft} units left</span>
      </div>
      <div className="w-full bg-gray-200/70 rounded-full h-2 overflow-hidden">
        <div className="bg-[#b24d4d] h-2 rounded-full" style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}
