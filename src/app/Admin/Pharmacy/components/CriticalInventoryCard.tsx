import React from "react";
import { InventoryProgressItem } from "./InventoryProgressItem";
import { Button } from "@/components/ui/button";
import { MdRefresh } from "react-icons/md";
import { criticalInventory } from "../data/pharmacy-data";

export function CriticalInventoryCard() {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-7 shadow-[0_18px_50px_rgba(23,40,58,0.07)]">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-[24px] font-black tracking-tight text-[var(--text-primary)]">
          Critical Inventory
        </h3>
        <button className="cursor-pointer text-sm font-black text-[var(--accent)] hover:underline">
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
          className="flex h-[46px] w-full items-center justify-center gap-2 rounded-2xl text-[15px]"
        >
          <MdRefresh size={18} /> Request Restock
        </Button>
      </div>
    </div>
  );
}
