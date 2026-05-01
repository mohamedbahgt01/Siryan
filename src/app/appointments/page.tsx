"use client";

import React, { useState, useMemo } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { AppointmentCard } from "@/components/appointments/appointment-card";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/ui/status-badge";
import { Search, Plus, CalendarDays, Filter } from "lucide-react";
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-brand-text">Appointment Management</h2>
            <p className="text-sm text-brand-muted mt-1">Schedule and manage clinical appointments</p>
          </div>
          <Button variant="primary" className="gap-2 w-full sm:w-auto">
            <Plus className="h-4 w-4" /> New Appointment
          </Button>
        </div>
      </div>

      {/* Filters */}
      <GlassCard padding="sm" className="mb-6">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted/50 h-4 w-4" />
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
                    ? "bg-brand-primary text-white shadow-sm"
                    : "text-brand-muted hover:bg-brand-surface"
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
          <CalendarDays className="h-12 w-12 text-brand-muted/30 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-brand-text mb-1">No Appointments Found</h3>
          <p className="text-sm text-brand-muted">Try adjusting your search or filter criteria</p>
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
        <p className="text-sm text-brand-muted">Showing {filtered.length} of {appointments.length} appointments</p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>Previous</Button>
          <Button variant="outline" size="sm">Next</Button>
        </div>
      </div>
    </AppShell>
  );
}
