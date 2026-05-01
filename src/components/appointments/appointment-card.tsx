"use client";

import React from "react";
import { cn } from "@/lib/utils";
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
    <GlassCard className="hover:shadow-md transition-all duration-200 group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="text-xs">{getInitials(appointment.patientName)}</AvatarFallback>
          </Avatar>
          <div>
            <h4 className="text-sm font-semibold text-brand-text">{appointment.patientName}</h4>
            <p className="text-xs text-brand-muted">{appointment.patientAge}y · {appointment.patientGender}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={appointment.status} dot />
          <button className="p-1 rounded-lg hover:bg-brand-surface text-brand-muted opacity-0 group-hover:opacity-100 transition-opacity" aria-label="More options">
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-xs text-brand-muted">
          <CalendarIcon className="h-3.5 w-3.5" />
          <span>{appointment.date}</span>
          <span>·</span>
          <Clock className="h-3.5 w-3.5" />
          <span>{appointment.time}</span>
          <span className="text-brand-primary font-medium">({appointment.duration})</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-brand-muted">
          <MapPin className="h-3.5 w-3.5" />
          <span>{appointment.department}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-brand-outline/20">
        <div className="text-xs">
          <span className="text-brand-muted">Dr. </span>
          <span className="font-medium text-brand-text">{appointment.doctorName.replace("Dr. ", "")}</span>
          <span className="text-brand-muted ml-1">· {appointment.doctorSpecialty}</span>
        </div>
        <div className="flex items-center gap-2">
          {appointment.status === "pending" && (
            <Button variant="primary" size="sm">Confirm</Button>
          )}
          {(appointment.status === "confirmed" || appointment.status === "pending") && (
            <Button variant="ghost" size="sm">Reschedule</Button>
          )}
        </div>
      </div>

      {appointment.notes && (
        <div className="mt-3 p-2 rounded-lg bg-brand-primary/5 border border-brand-primary/10">
          <p className="text-[11px] text-brand-muted italic">{appointment.notes}</p>
        </div>
      )}
    </GlassCard>
  );
}
