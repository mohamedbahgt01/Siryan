import React from "react";
import { StatCard } from "./StatCard";
import { CriticalInventoryCard } from "./CriticalInventoryCard";
import { IncomingOrdersTable } from "./IncomingOrdersTable";
import { Button } from "@/components/ui/button";
import { MdAssignment, MdWarning, MdLocalShipping, MdPrint, MdAdd } from "react-icons/md";

export function PharmacyOperationsContent() {
  return (
    <div className="max-w-[1400px] mx-auto flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2 mb-2">
        <div>
          <h2 className="text-[34px] font-bold text-gray-900 tracking-tight">Pharmacy Operations</h2>
          <p className="text-gray-500 text-[16px] mt-1.5 font-medium">Overview of inventory, pending distributions, and alerts.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="rounded-xl border-gray-200 text-[#147a73] font-bold bg-white hover:bg-[#e8f1e9] hover:text-[#147a73] hover:border-[#147a73]/20 gap-2 h-[46px] px-6 text-[15px] shadow-sm">
            <MdPrint size={18} /> Export Report
          </Button>
          <Button className="rounded-xl bg-[#0e6e65] hover:bg-[#0b5c54] text-white font-bold gap-2 h-[46px] px-6 text-[15px] shadow-sm">
            <MdAdd size={20} /> New Order
          </Button>
        </div>
      </div>

      {/* KPI Cards & Critical Inventory */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
        <div className="xl:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <StatCard
            icon={<MdAssignment size={28} />}
            value={34}
            label="Pending Orders"
            badgeStatus="Normal"
            iconBgColor="bg-[#e8f1e9]"
            iconColor="text-[#147a73]"
          />
          <StatCard
            icon={<MdWarning size={28} />}
            value={12}
            label="Low Stock Alerts"
            badgeStatus="Action Needed"
            iconBgColor="bg-[#ffe4e1]"
            iconColor="text-[#b24d4d]"
            hasWarningBg={true}
          />
          <StatCard
            icon={<MdLocalShipping size={28} />}
            value={128}
            label="Items Received Today"
            iconBgColor="bg-gray-100"
            iconColor="text-gray-600"
          />
        </div>
        <div className="xl:col-span-4">
          <CriticalInventoryCard />
        </div>
      </div>

      {/* Table */}
      <IncomingOrdersTable />
    </div>
  );
}
