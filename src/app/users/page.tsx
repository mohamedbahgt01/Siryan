"use client";

import React, { useState, useMemo } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { UserTable } from "@/components/users/user-table";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, UserPlus, Users as UsersIcon } from "lucide-react";
import { users } from "@/lib/data/users";
import type { UserRole, UserStatus } from "@/lib/types";

const roleFilters: { value: UserRole | "all"; label: string }[] = [
  { value: "all", label: "All Roles" },
  { value: "doctor", label: "Doctors" },
  { value: "nurse", label: "Nurses" },
  { value: "pharmacist", label: "Pharmacists" },
  { value: "admin", label: "Admins" },
  { value: "receptionist", label: "Receptionists" },
  { value: "lab-tech", label: "Lab Techs" },
];

const statusFilters: { value: UserStatus | "all"; label: string }[] = [
  { value: "all", label: "All Status" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "blocked", label: "Blocked" },
];

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<UserRole | "all">("all");
  const [statusFilter, setStatusFilter] = useState<UserStatus | "all">("all");

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchesSearch = !search ||
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        u.department.toLowerCase().includes(search.toLowerCase());
      const matchesRole = roleFilter === "all" || u.role === roleFilter;
      const matchesStatus = statusFilter === "all" || u.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [search, roleFilter, statusFilter]);

  return (
    <AppShell title="Users">
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-brand-text">User Management</h2>
            <p className="text-sm text-brand-muted mt-1">Manage clinical and administrative users</p>
          </div>
          <Button variant="primary" className="gap-2 w-full sm:w-auto">
            <UserPlus className="h-4 w-4" /> Add User
          </Button>
        </div>
      </div>

      {/* Filters */}
      <GlassCard padding="sm" className="mb-6">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted/50 h-4 w-4" />
            <Input
              placeholder="Search by name, email, or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {roleFilters.map((r) => (
              <button
                key={r.value}
                onClick={() => setRoleFilter(r.value)}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  roleFilter === r.value
                    ? "bg-brand-primary text-white shadow-sm"
                    : "text-brand-muted hover:bg-brand-surface"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            {statusFilters.map((s) => (
              <button
                key={s.value}
                onClick={() => setStatusFilter(s.value)}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  statusFilter === s.value
                    ? "bg-brand-primary text-white shadow-sm"
                    : "text-brand-muted hover:bg-brand-surface"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Results */}
      {filtered.length === 0 ? (
        <GlassCard className="text-center py-12">
          <UsersIcon className="h-12 w-12 text-brand-muted/30 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-brand-text mb-1">No Users Found</h3>
          <p className="text-sm text-brand-muted">Try adjusting your search or filter criteria</p>
        </GlassCard>
      ) : (
        <>
          <UserTable users={filtered} />
          <div className="flex items-center justify-between mt-6">
            <p className="text-sm text-brand-muted">Showing {filtered.length} of {users.length} users</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </>
      )}
    </AppShell>
  );
}
