"use client";

import React, { useState, useMemo } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { AppointmentCard } from "@/components/appointments/appointment-card";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, CalendarDays } from "lucide-react";
import { appointments } from "@/lib/data/appointments";
import type { AppointmentStatus } from "@/lib/types";

const statuses: { value: AppointmentStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "confirmed", label: "Confirmed" },
  { value: "pending", label: "Pending" },
  { value: "cancelled", label: "Cancelled" },
  { value: "completed", label: "Completed" },
  { value: "no-show", label: "No Show" },
];

export default function AppointmentsPage() {
  const [search, setSearch] = useState("");
  const [activeStatus, setActiveStatus] = useState<AppointmentStatus | "all">("all");

  const filtered = useMemo(() => {
    return appointments.filter((apt) => {
      const matchesSearch = !search ||
        apt.patientName.toLowerCase().includes(search.toLowerCase()) ||
        apt.doctorName.toLowerCase().includes(search.toLowerCase()) ||
        apt.department.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = activeStatus === "all" || apt.status === activeStatus;
      return matchesSearch && matchesStatus;
    });
  }, [search, activeStatus]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: appointments.length };
    appointments.forEach((a) => { map[a.status] = (map[a.status] || 0) + 1; });
    return map;
  }, []);

  return (
    <AppShell title="Appointments">
      <div className="mb-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[var(--accent)]">
              Clinical Flow
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[var(--text-primary)] ">
              Appointment Management
            </h2>
            <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
              Schedule and manage clinical appointments.
            </p>
          </div>
          <Button variant="primary" className="gap-2 w-full sm:w-auto">
            <Plus className="h-4 w-4" /> New Appointment
          </Button>
        </div>
      </div>

      {/* Filters */}
      <GlassCard padding="sm" className="mb-6">
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
            <Input
              placeholder="Search by patient, doctor, or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {statuses.map((s) => (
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
          <CalendarDays className="mx-auto mb-4 h-12 w-12 text-[var(--accent)]/30" />
          <h3 className="mb-1 text-lg font-black text-[var(--text-primary)]">No Appointments Found</h3>
          <p className="text-sm text-[var(--text-secondary)]">Try adjusting your search or filter criteria</p>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 animate-stagger">
          {filtered.map((apt) => (
            <AppointmentCard key={apt.id} appointment={apt} />
          ))}
        </div>
      )}

      {/* Pagination hint */}
      <div className="flex items-center justify-between mt-6">
        <p className="text-sm font-medium text-[var(--text-secondary)]">Showing {filtered.length} of {appointments.length} appointments</p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>Previous</Button>
          <Button variant="outline" size="sm">Next</Button>
        </div>
      </div>
    </AppShell>
  );
}
