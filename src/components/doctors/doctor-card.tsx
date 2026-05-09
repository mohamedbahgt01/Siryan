"use client";

import React from "react";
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
    <GlassCard className="group hover:-translate-y-0.5 hover:shadow-[0_24px_70px_rgba(23,40,58,0.12)]">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12">
            <AvatarFallback className="bg-[var(--accent)]/10 text-sm font-black text-[var(--accent)]">
              {getInitials(doctor.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h4 className="text-sm font-black text-[var(--text-primary)] ">
              {doctor.name}
            </h4>
            <p className="text-xs font-semibold text-[var(--text-secondary)]">{doctor.specialty}</p>
            <p className="text-[10px] font-medium text-[var(--text-muted)]">
              {doctor.department} / {doctor.experience}
            </p>
          </div>
        </div>
        <StatusBadge status={doctor.status} dot />
      </div>

      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            <UsersIcon className="h-3.5 w-3.5" />
            <span>Patient Load</span>
          </div>
          <span className="text-xs font-black text-[var(--text-primary)] ">
            {doctor.patientLoad}/{doctor.maxPatients}
          </span>
        </div>
        <Progress
          value={loadPct}
          indicatorColor={loadPct > 90 ? "#D4145A" : loadPct > 70 ? "#F59E0B" : "#059669"}
          className="h-2"
        />
      </div>

      <div className="mb-4 space-y-2">
        {doctor.nextAppointment && (
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
            <Clock className="h-3.5 w-3.5" />
            <span>
              Next:{" "}
              <span className="font-black text-[var(--text-primary)] ">
                {doctor.nextAppointment}
              </span>
            </span>
          </div>
        )}
        <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
          <span>{doctor.rating}/5.0 rating</span>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-[var(--border)] pt-4">
        <button
          className="flex items-center gap-1.5 text-xs font-black text-[var(--accent)] hover:underline"
          aria-label={`Call ${doctor.name}`}
        >
          <Phone className="h-3 w-3" />
          <span className="hidden sm:inline">Call</span>
        </button>
        <span className="text-[var(--border)]">/</span>
        <button
          className="flex items-center gap-1.5 text-xs font-black text-[var(--accent)] hover:underline"
          aria-label={`Email ${doctor.name}`}
        >
          <Mail className="h-3 w-3" />
          <span className="hidden sm:inline">Email</span>
        </button>
      </div>
    </GlassCard>
  );
}
