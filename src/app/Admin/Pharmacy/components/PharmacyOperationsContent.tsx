import React from "react";
import { StatCard } from "./StatCard";
import { CriticalInventoryCard } from "./CriticalInventoryCard";
import { IncomingOrdersTable } from "./IncomingOrdersTable";
import { Button } from "@/components/ui/button";
import { MdAssignment, MdWarning, MdLocalShipping, MdPrint, MdAdd } from "react-icons/md";

export function PharmacyOperationsContent() {
  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-8">
      {/* Header */}
      <div className="mb-2 mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[var(--accent)]">
            Medication Flow
          </p>
          <h2 className="mt-2 text-[34px] font-black tracking-tight text-[var(--text-primary)] ">Pharmacy Operations</h2>
          <p className="mt-1.5 text-[16px] font-medium text-[var(--text-secondary)]">Overview of inventory, pending distributions, and alerts.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="outline" className="h-[46px] gap-2 rounded-2xl px-6 text-[15px]">
            <MdPrint size={18} /> Export Report
          </Button>
          <Button className="h-[46px] gap-2 rounded-2xl px-6 text-[15px]">
            <MdAdd size={20} /> New Order
          </Button>
        </div>
      </div>

      {/* KPI Cards & Critical Inventory */}
      <div className="grid grid-cols-1 items-stretch gap-6 xl:grid-cols-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 xl:col-span-8">
          <StatCard
            icon={<MdAssignment size={28} />}
            value={34}
            label="Pending Orders"
            badgeStatus="Normal"
            iconBgColor="bg-[var(--accent)]/10"
            iconColor="text-[var(--accent)]"
          />
          <StatCard
            icon={<MdWarning size={28} />}
            value={12}
            label="Low Stock Alerts"
            badgeStatus="Action Needed"
            iconBgColor="bg-[var(--accent)]/10"
            iconColor="text-[var(--accent)]"
            hasWarningBg={true}
          />
          <StatCard
            icon={<MdLocalShipping size={28} />}
            value={128}
            label="Items Received Today"
            iconBgColor="bg-[var(--surface-raised)]"
            iconColor="text-[var(--text-secondary)]"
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
