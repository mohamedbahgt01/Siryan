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
    <div className="w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] shadow-[0_18px_50px_rgba(23,40,58,0.07)]">
      <div className="border-b border-[var(--border)] p-6">
        <h3 className="text-xl font-black text-[var(--text-primary)]">Department Allocation</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-[var(--surface-raised)] text-xs font-black uppercase tracking-[0.16em] text-[var(--text-secondary)]">
            <tr>
              <th className="px-6 py-4">Department</th>
              <th className="px-6 py-4">Consumables Budget</th>
              <th className="px-6 py-4">Current Value</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 w-10 text-center"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)] font-medium text-[var(--text-primary)]">
            {data.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center font-normal text-[var(--text-secondary)]">
                  No department allocations found.
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-[var(--surface-raised)]/55">
                  <td className="px-6 py-4">{row.department}</td>
                  <td className="px-6 py-4 font-normal text-[var(--text-secondary)]">{formatCurrency(row.consumablesBudget)}</td>
                  <td className={cn("px-6 py-4 font-normal", 
                    row.status === "Near Limit" ? "text-amber-600" : 
                    row.status === "Over Budget" ? "text-[var(--accent)]" : "text-[#059669]"
                  )}>
                    {formatCurrency(row.currentValue)}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={row.status} variant={getStatusVariant(row.status)} />
                  </td>
                  <td className="px-6 py-4 relative text-center">
                    <button 
                      onClick={() => toggleMenu(row.id)}
                      className="rounded-xl p-1.5 text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)]"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>
                    
                    {openMenuId === row.id && (
                      <>
                        <div 
                          className="fixed inset-0 z-10" 
                          onClick={() => setOpenMenuId(null)}
                        />
                        <div className="absolute right-8 top-10 z-20 flex w-48 flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-1 text-left text-sm font-normal shadow-[0_18px_50px_rgba(23,40,58,0.16)]">
                          <button 
                            className="flex w-full items-center gap-2 px-4 py-2 text-left text-[var(--text-primary)] hover:bg-[var(--surface-raised)]"
                            onClick={() => { setOpenMenuId(null); onViewDetails(row); }}
                          >
                            <Eye className="h-4 w-4 text-[var(--text-secondary)]" /> View details
                          </button>
                          <button 
                            className="flex w-full items-center gap-2 px-4 py-2 text-left text-[var(--text-primary)] hover:bg-[var(--surface-raised)]"
                            onClick={() => { setOpenMenuId(null); onEditAllocation(row); }}
                          >
                            <Edit className="h-4 w-4 text-[var(--text-secondary)]" /> Edit allocation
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
