"use client";

import React from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, MoreVertical, Calendar as CalendarIcon } from "lucide-react";
import { getInitials } from "@/lib/utils";
import type { Appointment } from "@/lib/types";

interface AppointmentCardProps {
  appointment: Appointment;
}

export function AppointmentCard({ appointment }: AppointmentCardProps) {
  return (
    <GlassCard className="group hover:-translate-y-0.5 hover:shadow-[0_24px_70px_rgba(23,40,58,0.12)]">
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-11 w-11">
            <AvatarFallback className="bg-[var(--accent)]/10 text-xs text-[var(--accent)]">
              {getInitials(appointment.patientName)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h4 className="text-sm font-black text-[var(--text-primary)] ">
              {appointment.patientName}
            </h4>
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              {appointment.patientAge}y / {appointment.patientGender}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={appointment.status} dot />
          <button
            className="rounded-xl p-1.5 text-[var(--text-secondary)] opacity-0 transition-all hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)] group-hover:opacity-100"
            aria-label="More options"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mb-4 space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
          <CalendarIcon className="h-3.5 w-3.5" />
          <span>{appointment.date}</span>
          <span>/</span>
          <Clock className="h-3.5 w-3.5" />
          <span>{appointment.time}</span>
          <span className="font-bold text-[var(--accent)]">({appointment.duration})</span>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
          <MapPin className="h-3.5 w-3.5" />
          <span>{appointment.department}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <div className="min-w-0 text-xs">
          <span className="text-[var(--text-secondary)]">Dr. </span>
          <span className="font-black text-[var(--text-primary)] ">
            {appointment.doctorName.replace("Dr. ", "")}
          </span>
          <span className="ml-1 text-[var(--text-secondary)]">/ {appointment.doctorSpecialty}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {appointment.status === "pending" && (
            <Button variant="primary" size="sm">
              Confirm
            </Button>
          )}
          {(appointment.status === "confirmed" || appointment.status === "pending") && (
            <Button variant="ghost" size="sm">
              Reschedule
            </Button>
          )}
        </div>
      </div>

      {appointment.notes && (
        <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-3">
          <p className="text-[11px] font-medium italic text-[var(--text-secondary)]">
            {appointment.notes}
          </p>
        </div>
      )}
    </GlassCard>
  );
}
