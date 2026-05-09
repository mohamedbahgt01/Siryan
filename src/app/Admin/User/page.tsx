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
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[var(--accent)]">
              Access Control
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[var(--text-primary)] ">
              User Management
            </h2>
            <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
              Manage clinical and administrative users.
            </p>
          </div>
          <Button variant="primary" className="gap-2 w-full sm:w-auto">
            <UserPlus className="h-4 w-4" /> Add User
          </Button>
        </div>
      </div>

      {/* Filters */}
      <GlassCard padding="sm" className="mb-6">
        <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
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
                    ? "bg-[var(--accent)] text-white shadow-[0_10px_24px_rgba(212,20,90,0.20)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)]"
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
                    ? "bg-[var(--accent)] text-white shadow-[0_10px_24px_rgba(212,20,90,0.20)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)]"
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
          <UsersIcon className="mx-auto mb-4 h-12 w-12 text-[var(--accent)]/30" />
          <h3 className="mb-1 text-lg font-black text-[var(--text-primary)]">No Users Found</h3>
          <p className="text-sm text-[var(--text-secondary)]">Try adjusting your search or filter criteria</p>
        </GlassCard>
      ) : (
        <>
          <UserTable users={filtered} />
          <div className="flex items-center justify-between mt-6">
            <p className="text-sm font-medium text-[var(--text-secondary)]">Showing {filtered.length} of {users.length} users</p>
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
