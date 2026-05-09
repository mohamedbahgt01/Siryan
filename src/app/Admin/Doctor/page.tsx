"use client";

import React, { useState, useMemo } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { DoctorCard } from "@/components/doctors/doctor-card";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Stethoscope, UserPlus } from "lucide-react";
import { doctors } from "@/lib/data/doctors";
import type { DoctorStatus } from "@/lib/types";

const statusFilters: { value: DoctorStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "available", label: "Available" },
  { value: "in-surgery", label: "In Surgery" },
  { value: "on-rounds", label: "On Rounds" },
  { value: "busy", label: "Busy" },
  { value: "on-leave", label: "On Leave" },
];

export default function DoctorsPage() {
  const [search, setSearch] = useState("");
  const [activeStatus, setActiveStatus] = useState<DoctorStatus | "all">("all");

  const filtered = useMemo(() => {
    return doctors.filter((doc) => {
      const matchesSearch = !search ||
        doc.name.toLowerCase().includes(search.toLowerCase()) ||
        doc.specialty.toLowerCase().includes(search.toLowerCase()) ||
        doc.department.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = activeStatus === "all" || doc.status === activeStatus;
      return matchesSearch && matchesStatus;
    });
  }, [search, activeStatus]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: doctors.length };
    doctors.forEach((d) => { map[d.status] = (map[d.status] || 0) + 1; });
    return map;
  }, []);

  return (
    <AppShell title="Doctors">
      <div className="mb-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[var(--accent)]">
              Staff Operations
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[var(--text-primary)] ">
              Doctor Management
            </h2>
            <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
              Monitor physician availability and workload.
            </p>
          </div>
          <Button variant="primary" className="gap-2 w-full sm:w-auto">
            <UserPlus className="h-4 w-4" /> Add Doctor
          </Button>
        </div>
      </div>

      {/* Filters */}
      <GlassCard padding="sm" className="mb-6">
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
            <Input
              placeholder="Search by name, specialty, or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {statusFilters.map((s) => (
              <button
                key={s.value}
                onClick={() => setActiveStatus(s.value)}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeStatus === s.value
                    ? "bg-[var(--accent)] text-white shadow-[0_10px_24px_rgba(212,20,90,0.20)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)]"
                }`}
              >
                {s.label} ({counts[s.value] || 0})
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Results */}
      {filtered.length === 0 ? (
        <GlassCard className="text-center py-12">
          <Stethoscope className="mx-auto mb-4 h-12 w-12 text-[var(--accent)]/30" />
          <h3 className="mb-1 text-lg font-black text-[var(--text-primary)]">No Doctors Found</h3>
          <p className="text-sm text-[var(--text-secondary)]">Try adjusting your search or filter criteria</p>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 animate-stagger">
          {filtered.map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </div>
      )}
    </AppShell>
  );
}
