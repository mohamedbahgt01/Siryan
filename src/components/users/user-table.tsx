"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MoreVertical, Edit, ShieldBan, Eye } from "lucide-react";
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
  doctor: "bg-brand-primary/10 text-brand-primary",
  nurse: "bg-emerald-100 text-emerald-700",
  pharmacist: "bg-blue-100 text-blue-700",
  receptionist: "bg-amber-100 text-amber-700",
  "lab-tech": "bg-pink-100 text-pink-700",
};

export function UserTable({ users }: UserTableProps) {
  return (
    <GlassCard padding="sm" className="overflow-hidden">
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-brand-outline/20">
              <th className="text-left p-4 text-xs font-semibold text-brand-muted uppercase tracking-wider">User</th>
              <th className="text-left p-4 text-xs font-semibold text-brand-muted uppercase tracking-wider">Role</th>
              <th className="text-left p-4 text-xs font-semibold text-brand-muted uppercase tracking-wider">Department</th>
              <th className="text-left p-4 text-xs font-semibold text-brand-muted uppercase tracking-wider">Status</th>
              <th className="text-left p-4 text-xs font-semibold text-brand-muted uppercase tracking-wider">Last Active</th>
              <th className="text-right p-4 text-xs font-semibold text-brand-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-brand-outline/10 hover:bg-brand-primary/[0.02] transition-colors group">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="text-xs">{getInitials(user.name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-brand-text">{user.name}</p>
                      <p className="text-xs text-brand-muted">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold", roleBadgeColors[user.role] || "bg-gray-100 text-gray-700")}>
                    {roleLabels[user.role] || user.role}
                  </span>
                </td>
                <td className="p-4 text-sm text-brand-muted">{user.department}</td>
                <td className="p-4"><StatusBadge status={user.status} dot /></td>
                <td className="p-4 text-sm text-brand-muted">{user.lastActive}</td>
                <td className="p-4">
                  <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 rounded-lg hover:bg-brand-surface text-brand-muted" aria-label="View user"><Eye className="h-4 w-4" /></button>
                    <button className="p-1.5 rounded-lg hover:bg-brand-surface text-brand-muted" aria-label="Edit user"><Edit className="h-4 w-4" /></button>
                    <button className="p-1.5 rounded-lg hover:bg-red-50 text-brand-muted hover:text-red-600" aria-label="Block user"><ShieldBan className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3 p-2">
        {users.map((user) => (
          <div key={user.id} className="p-4 rounded-xl bg-white/50 border border-brand-outline/20">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="text-xs">{getInitials(user.name)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-brand-text">{user.name}</p>
                  <p className="text-xs text-brand-muted">{user.email}</p>
                </div>
              </div>
              <StatusBadge status={user.status} />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold", roleBadgeColors[user.role])}>
                {roleLabels[user.role]}
              </span>
              <span className="text-xs text-brand-muted">{user.department}</span>
              <span className="text-xs text-brand-muted">· {user.lastActive}</span>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
