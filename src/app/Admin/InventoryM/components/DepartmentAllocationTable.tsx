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
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden w-full">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-xl font-semibold text-gray-900">Department Allocation</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-gray-50/50 text-gray-500 font-medium text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Department</th>
              <th className="px-6 py-4">Consumables Budget</th>
              <th className="px-6 py-4">Current Value</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 w-10 text-center"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-900 font-medium">
            {data.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-gray-500 font-normal">
                  No department allocations found.
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">{row.department}</td>
                  <td className="px-6 py-4 text-gray-500 font-normal">{formatCurrency(row.consumablesBudget)}</td>
                  <td className={cn("px-6 py-4 font-normal", 
                    row.status === "Near Limit" ? "text-amber-600" : 
                    row.status === "Over Budget" ? "text-rose-600" : "text-teal-600"
                  )}>
                    {formatCurrency(row.currentValue)}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={row.status} variant={getStatusVariant(row.status)} />
                  </td>
                  <td className="px-6 py-4 relative text-center">
                    <button 
                      onClick={() => toggleMenu(row.id)}
                      className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>
                    
                    {openMenuId === row.id && (
                      <>
                        <div 
                          className="fixed inset-0 z-10" 
                          onClick={() => setOpenMenuId(null)}
                        />
                        <div className="absolute right-8 top-10 z-20 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 flex flex-col text-sm font-normal text-left">
                          <button 
                            className="px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-gray-700 w-full text-left"
                            onClick={() => { setOpenMenuId(null); onViewDetails(row); }}
                          >
                            <Eye className="h-4 w-4 text-gray-400" /> View details
                          </button>
                          <button 
                            className="px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-gray-700 w-full text-left"
                            onClick={() => { setOpenMenuId(null); onEditAllocation(row); }}
                          >
                            <Edit className="h-4 w-4 text-gray-400" /> Edit allocation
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
