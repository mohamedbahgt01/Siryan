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
  doctor: "bg-[var(--accent)]/10 text-[var(--accent)]",
  nurse: "bg-[#3B82F6]/10 text-[#2563EB]",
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
            <tr className="border-b border-[var(--border)] bg-[var(--surface-raised)]">
              <th className="p-4 text-left text-xs font-black uppercase tracking-[0.16em] text-[var(--text-secondary)]">User</th>
              <th className="p-4 text-left text-xs font-black uppercase tracking-[0.16em] text-[var(--text-secondary)]">Role</th>
              <th className="p-4 text-left text-xs font-black uppercase tracking-[0.16em] text-[var(--text-secondary)]">Department</th>
              <th className="p-4 text-left text-xs font-black uppercase tracking-[0.16em] text-[var(--text-secondary)]">Status</th>
              <th className="p-4 text-left text-xs font-black uppercase tracking-[0.16em] text-[var(--text-secondary)]">Last Active</th>
              <th className="p-4 text-right text-xs font-black uppercase tracking-[0.16em] text-[var(--text-secondary)]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="group border-b border-[var(--border)]/70 transition-colors last:border-0 hover:bg-[var(--surface-raised)]/55"
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-[var(--accent)]/10 text-xs text-[var(--accent)]">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-black text-[var(--text-primary)] ">{user.name}</p>
                      <p className="text-xs font-medium text-[var(--text-secondary)]">{user.email}</p>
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
                <td className="p-4 text-sm font-medium text-[var(--text-secondary)]">{user.department}</td>
                <td className="p-4">
                  <StatusBadge status={user.status} dot />
                </td>
                <td className="p-4 text-sm font-medium text-[var(--text-secondary)]">{user.lastActive}</td>
                <td className="p-4">
                  <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <button className="rounded-xl p-2 text-[var(--text-secondary)] hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)]" aria-label="View user">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="rounded-xl p-2 text-[var(--text-secondary)] hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)]" aria-label="Edit user">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="rounded-xl p-2 text-[var(--text-secondary)] hover:bg-[var(--accent)]/10 hover:text-[var(--accent)]" aria-label="Block user">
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
          <div key={user.id} className="rounded-2xl border border-[var(--border)] bg-white p-4">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-[var(--accent)]/10 text-xs text-[var(--accent)]">
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-black text-[var(--text-primary)]">{user.name}</p>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">{user.email}</p>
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
              <span className="text-xs font-medium text-[var(--text-secondary)]">{user.department}</span>
              <span className="text-xs font-medium text-[var(--text-secondary)]">/ {user.lastActive}</span>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
