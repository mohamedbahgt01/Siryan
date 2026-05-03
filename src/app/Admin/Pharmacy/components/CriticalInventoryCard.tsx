import React from "react";
import { InventoryProgressItem } from "./InventoryProgressItem";
import { Button } from "@/components/ui/button";
import { MdRefresh } from "react-icons/md";
import { criticalInventory } from "../data/pharmacy-data";

export function CriticalInventoryCard() {
  return (
    <div className="bg-white rounded-3xl p-7 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] border border-gray-100/50 flex flex-col h-full">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-[24px] font-bold text-gray-900 tracking-tight">
          Critical Inventory
        </h3>
        <button className="text-sm font-bold text-[#147a73] hover:text-[#0f5c56] cursor-pointer">
          View All
        </button>
      </div>

      <div className="flex-1 space-y-6 mt-2">
        {criticalInventory.map((item) => (
          <InventoryProgressItem
            key={item.id}
            name={item.name}
            unitsLeft={item.unitsLeft}
            totalUnits={item.totalUnits}
          />
        ))}
      </div>

      <div className="mt-8 pt-2">
        <Button
          variant="outline"
          className="w-full flex items-center justify-center gap-2 border-gray-200 text-gray-700 hover:bg-gray-50 h-[46px] rounded-xl font-bold text-[15px]"
        >
          <MdRefresh size={18} /> Request Restock
        </Button>
      </div>
    </div>
  );
}
