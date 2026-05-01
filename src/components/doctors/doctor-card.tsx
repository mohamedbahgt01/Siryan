"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Clock, Phone, Mail, Star, Users as UsersIcon } from "lucide-react";
import { getInitials } from "@/lib/utils";
import type { Doctor } from "@/lib/types";

interface DoctorCardProps {
  doctor: Doctor;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const loadPct = (doctor.patientLoad / doctor.maxPatients) * 100;

  return (
    <GlassCard className="hover:shadow-md transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12">
            <AvatarFallback className="text-sm font-bold">{getInitials(doctor.name)}</AvatarFallback>
          </Avatar>
          <div>
            <h4 className="text-sm font-semibold text-brand-text">{doctor.name}</h4>
            <p className="text-xs text-brand-muted">{doctor.specialty}</p>
            <p className="text-[10px] text-brand-muted/70">{doctor.department} · {doctor.experience}</p>
          </div>
        </div>
        <StatusBadge status={doctor.status} dot />
      </div>

      {/* Patient Load */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5 text-xs text-brand-muted">
            <UsersIcon className="h-3.5 w-3.5" />
            <span>Patient Load</span>
          </div>
          <span className="text-xs font-semibold text-brand-text">{doctor.patientLoad}/{doctor.maxPatients}</span>
        </div>
        <Progress
          value={loadPct}
          indicatorColor={loadPct > 90 ? "#dc2626" : loadPct > 70 ? "#d97706" : "#059669"}
          className="h-1.5"
        />
      </div>

      {/* Details */}
      <div className="space-y-2 mb-4">
        {doctor.nextAppointment && (
          <div className="flex items-center gap-2 text-xs text-brand-muted">
            <Clock className="h-3.5 w-3.5" />
            <span>Next: <span className="text-brand-text font-medium">{doctor.nextAppointment}</span></span>
          </div>
        )}
        <div className="flex items-center gap-2 text-xs text-brand-muted">
          <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
          <span>{doctor.rating}/5.0 rating</span>
        </div>
      </div>

      {/* Contact */}
      <div className="flex items-center gap-2 pt-3 border-t border-brand-outline/20">
        <button className="flex items-center gap-1.5 text-xs text-brand-primary hover:underline" aria-label={`Call ${doctor.name}`}>
          <Phone className="h-3 w-3" />
          <span className="hidden sm:inline">Call</span>
        </button>
        <span className="text-brand-outline">·</span>
        <button className="flex items-center gap-1.5 text-xs text-brand-primary hover:underline" aria-label={`Email ${doctor.name}`}>
          <Mail className="h-3 w-3" />
          <span className="hidden sm:inline">Email</span>
        </button>
      </div>
    </GlassCard>
  );
}
