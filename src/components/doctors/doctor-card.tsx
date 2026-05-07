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
            <AvatarFallback className="bg-[#00A6A6]/10 text-sm font-black text-[#008B8B]">
              {getInitials(doctor.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h4 className="text-sm font-black text-[#17283A] dark:text-white">
              {doctor.name}
            </h4>
            <p className="text-xs font-semibold text-[#64748B]">{doctor.specialty}</p>
            <p className="text-[10px] font-medium text-[#94A3B8]">
              {doctor.department} / {doctor.experience}
            </p>
          </div>
        </div>
        <StatusBadge status={doctor.status} dot />
      </div>

      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
            <UsersIcon className="h-3.5 w-3.5" />
            <span>Patient Load</span>
          </div>
          <span className="text-xs font-black text-[#17283A] dark:text-white">
            {doctor.patientLoad}/{doctor.maxPatients}
          </span>
        </div>
        <Progress
          value={loadPct}
          indicatorColor={loadPct > 90 ? "#D4145A" : loadPct > 70 ? "#F59E0B" : "#00A6A6"}
          className="h-2"
        />
      </div>

      <div className="mb-4 space-y-2">
        {doctor.nextAppointment && (
          <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
            <Clock className="h-3.5 w-3.5" />
            <span>
              Next:{" "}
              <span className="font-black text-[#17283A] dark:text-white">
                {doctor.nextAppointment}
              </span>
            </span>
          </div>
        )}
        <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
          <span>{doctor.rating}/5.0 rating</span>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-[#E8E2D8] pt-4">
        <button
          className="flex items-center gap-1.5 text-xs font-black text-[#D4145A] hover:underline"
          aria-label={`Call ${doctor.name}`}
        >
          <Phone className="h-3 w-3" />
          <span className="hidden sm:inline">Call</span>
        </button>
        <span className="text-[#E8E2D8]">/</span>
        <button
          className="flex items-center gap-1.5 text-xs font-black text-[#D4145A] hover:underline"
          aria-label={`Email ${doctor.name}`}
        >
          <Mail className="h-3 w-3" />
          <span className="hidden sm:inline">Email</span>
        </button>
      </div>
    </GlassCard>
  );
}
