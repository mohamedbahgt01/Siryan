"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Edit, ShieldBan, Eye } from "lucide-react";
import { getInitials } from "@/lib/utils";
import type { User } from "@/lib/types";

interface UserTableProps {
  users: User[];
}

const roleLabels: Record<string, string> = {
  admin: "Admin",
  doctor: "Doctor",
  nurse: "Nurse",
  pharmacist: "Pharmacist",
  receptionist: "Receptionist",
  "lab-tech": "Lab Tech",
};

const roleBadgeColors: Record<string, string> = {
  admin: "bg-violet-100 text-violet-700",
  doctor: "bg-[#D4145A]/10 text-[#D4145A]",
  nurse: "bg-[#00A6A6]/10 text-[#008B8B]",
  pharmacist: "bg-blue-100 text-blue-700",
  receptionist: "bg-amber-100 text-amber-700",
  "lab-tech": "bg-pink-100 text-pink-700",
};

export function UserTable({ users }: UserTableProps) {
  return (
    <GlassCard padding="sm" className="overflow-hidden">
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#E8E2D8] bg-[#FAF7EF]/60">
              <th className="p-4 text-left text-xs font-black uppercase tracking-[0.16em] text-[#64748B]">User</th>
              <th className="p-4 text-left text-xs font-black uppercase tracking-[0.16em] text-[#64748B]">Role</th>
              <th className="p-4 text-left text-xs font-black uppercase tracking-[0.16em] text-[#64748B]">Department</th>
              <th className="p-4 text-left text-xs font-black uppercase tracking-[0.16em] text-[#64748B]">Status</th>
              <th className="p-4 text-left text-xs font-black uppercase tracking-[0.16em] text-[#64748B]">Last Active</th>
              <th className="p-4 text-right text-xs font-black uppercase tracking-[0.16em] text-[#64748B]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="group border-b border-[#E8E2D8]/70 transition-colors last:border-0 hover:bg-[#FAF7EF]/55"
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-[#D4145A]/10 text-xs text-[#D4145A]">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-black text-[#17283A] dark:text-white">{user.name}</p>
                      <p className="text-xs font-medium text-[#64748B]">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold",
                      roleBadgeColors[user.role] || "bg-slate-100 text-slate-700",
                    )}
                  >
                    {roleLabels[user.role] || user.role}
                  </span>
                </td>
                <td className="p-4 text-sm font-medium text-[#64748B]">{user.department}</td>
                <td className="p-4">
                  <StatusBadge status={user.status} dot />
                </td>
                <td className="p-4 text-sm font-medium text-[#64748B]">{user.lastActive}</td>
                <td className="p-4">
                  <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <button className="rounded-xl p-2 text-[#64748B] hover:bg-[#FAF7EF] hover:text-[#17283A]" aria-label="View user">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="rounded-xl p-2 text-[#64748B] hover:bg-[#FAF7EF] hover:text-[#17283A]" aria-label="Edit user">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="rounded-xl p-2 text-[#64748B] hover:bg-[#D4145A]/10 hover:text-[#D4145A]" aria-label="Block user">
                      <ShieldBan className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 p-2 md:hidden">
        {users.map((user) => (
          <div key={user.id} className="rounded-2xl border border-[#E8E2D8] bg-white p-4">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-[#D4145A]/10 text-xs text-[#D4145A]">
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-black text-[#17283A]">{user.name}</p>
                  <p className="text-xs font-medium text-[#64748B]">{user.email}</p>
                </div>
              </div>
              <StatusBadge status={user.status} />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold",
                  roleBadgeColors[user.role],
                )}
              >
                {roleLabels[user.role]}
              </span>
              <span className="text-xs font-medium text-[#64748B]">{user.department}</span>
              <span className="text-xs font-medium text-[#64748B]">/ {user.lastActive}</span>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
