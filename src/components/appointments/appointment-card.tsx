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
            <AvatarFallback className="bg-[#D4145A]/10 text-xs text-[#D4145A]">
              {getInitials(appointment.patientName)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h4 className="text-sm font-black text-[#17283A] dark:text-white">
              {appointment.patientName}
            </h4>
            <p className="text-xs font-medium text-[#64748B]">
              {appointment.patientAge}y / {appointment.patientGender}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={appointment.status} dot />
          <button
            className="rounded-xl p-1.5 text-[#64748B] opacity-0 transition-all hover:bg-[#FAF7EF] hover:text-[#17283A] group-hover:opacity-100"
            aria-label="More options"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mb-4 space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B]">
          <CalendarIcon className="h-3.5 w-3.5" />
          <span>{appointment.date}</span>
          <span>/</span>
          <Clock className="h-3.5 w-3.5" />
          <span>{appointment.time}</span>
          <span className="font-bold text-[#D4145A]">({appointment.duration})</span>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
          <MapPin className="h-3.5 w-3.5" />
          <span>{appointment.department}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#E8E2D8] pt-4">
        <div className="min-w-0 text-xs">
          <span className="text-[#64748B]">Dr. </span>
          <span className="font-black text-[#17283A] dark:text-white">
            {appointment.doctorName.replace("Dr. ", "")}
          </span>
          <span className="ml-1 text-[#64748B]">/ {appointment.doctorSpecialty}</span>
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
        <div className="mt-4 rounded-2xl border border-[#00A6A6]/15 bg-[#00A6A6]/8 p-3">
          <p className="text-[11px] font-medium italic text-[#64748B]">
            {appointment.notes}
          </p>
        </div>
      )}
    </GlassCard>
  );
}
