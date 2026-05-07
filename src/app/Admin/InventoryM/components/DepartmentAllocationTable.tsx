"use client";

import React from "react";
import { DepartmentAllocationData } from "../types/inventory-dashboard";
import { formatCurrency } from "../utils/inventory-dashboard-helpers";
import { StatusBadge } from "./StatusBadge";
import { MoreVertical, Eye, Edit } from "lucide-react";

interface DepartmentAllocationTableProps {
  data: DepartmentAllocationData[];
  onViewDetails: (dept: DepartmentAllocationData) => void;
  onEditAllocation: (dept: DepartmentAllocationData) => void;
}

export function DepartmentAllocationTable({ data, onViewDetails, onEditAllocation }: DepartmentAllocationTableProps) {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Optimal": return "success";
      case "Near Limit": return "warning";
      case "Over Budget": return "danger";
      default: return "default";
    }
  };

  const [openMenuId, setOpenMenuId] = React.useState<string | null>(null);

  const toggleMenu = (id: string) => {
    setOpenMenuId(openMenuId === id ? null : id);
  };

  return (
    <div className="w-full overflow-hidden rounded-3xl border border-[#E8E2D8] bg-white shadow-[0_18px_50px_rgba(23,40,58,0.07)]">
      <div className="border-b border-[#E8E2D8] p-6">
        <h3 className="text-xl font-black text-[#17283A]">Department Allocation</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-[#FAF7EF]/60 text-xs font-black uppercase tracking-[0.16em] text-[#64748B]">
            <tr>
              <th className="px-6 py-4">Department</th>
              <th className="px-6 py-4">Consumables Budget</th>
              <th className="px-6 py-4">Current Value</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 w-10 text-center"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E2D8] font-medium text-[#17283A]">
            {data.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center font-normal text-[#64748B]">
                  No department allocations found.
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-[#FAF7EF]/55">
                  <td className="px-6 py-4">{row.department}</td>
                  <td className="px-6 py-4 font-normal text-[#64748B]">{formatCurrency(row.consumablesBudget)}</td>
                  <td className={cn("px-6 py-4 font-normal", 
                    row.status === "Near Limit" ? "text-amber-600" : 
                    row.status === "Over Budget" ? "text-[#D4145A]" : "text-[#008B8B]"
                  )}>
                    {formatCurrency(row.currentValue)}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={row.status} variant={getStatusVariant(row.status)} />
                  </td>
                  <td className="px-6 py-4 relative text-center">
                    <button 
                      onClick={() => toggleMenu(row.id)}
                      className="rounded-xl p-1.5 text-[#64748B] transition-colors hover:bg-[#FAF7EF] hover:text-[#17283A]"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>
                    
                    {openMenuId === row.id && (
                      <>
                        <div 
                          className="fixed inset-0 z-10" 
                          onClick={() => setOpenMenuId(null)}
                        />
                        <div className="absolute right-8 top-10 z-20 flex w-48 flex-col rounded-2xl border border-[#E8E2D8] bg-white py-1 text-left text-sm font-normal shadow-[0_18px_50px_rgba(23,40,58,0.16)]">
                          <button 
                            className="flex w-full items-center gap-2 px-4 py-2 text-left text-[#17283A] hover:bg-[#FAF7EF]"
                            onClick={() => { setOpenMenuId(null); onViewDetails(row); }}
                          >
                            <Eye className="h-4 w-4 text-[#64748B]" /> View details
                          </button>
                          <button 
                            className="flex w-full items-center gap-2 px-4 py-2 text-left text-[#17283A] hover:bg-[#FAF7EF]"
                            onClick={() => { setOpenMenuId(null); onEditAllocation(row); }}
                          >
                            <Edit className="h-4 w-4 text-[#64748B]" /> Edit allocation
                          </button>
                        </div>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Need to import cn since it wasn't added to the file earlier
import { cn } from "@/lib/utils";
