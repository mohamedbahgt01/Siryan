"use client";

import React from "react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layouts/dashboard-layout";
import {
  PATIENT_GREETING,
  HEALTH_METRICS,
  HEART_RATE_BARS,
  NEXT_VISIT,
  RECENT_LABS,
  CARE_TEAM,
} from "@/lib/patient-data";

export default function PatientDashboardPage() {
  return (
    <DashboardLayout role="patient" title="Dashboard">
      {/* Greeting & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-[1.125rem] leading-[1.6] font-[400] text-m3-on-surface-variant mb-1">
            {PATIENT_GREETING.date}
          </p>
          <h2 className="text-[2.5rem] leading-[1.2] font-[700] text-m3-on-surface tracking-tight">
            Good morning, {PATIENT_GREETING.name}.
          </h2>
          <p className="text-[1rem] leading-[1.5] font-[400] text-m3-on-surface-variant mt-2 max-w-xl">
            {PATIENT_GREETING.message}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/patient/appointments/book/hospital"
            className="glass-panel flex items-center gap-2 px-5 py-2.5 rounded-full text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-primary hover:bg-[var(--surface-overlay)] transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">
              calendar_add_on
            </span>
            Book Visit
          </Link>
          <button className="glass-panel flex items-center gap-2 px-5 py-2.5 rounded-full text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-primary hover:bg-[var(--surface-overlay)] transition-all">
            <span className="material-symbols-outlined text-[20px]">
              medication
            </span>
            Request Refill
          </button>
          <button className="glass-panel flex items-center gap-2 px-5 py-2.5 rounded-full text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-primary hover:bg-[var(--surface-overlay)] transition-all">
            <span className="material-symbols-outlined text-[20px]">mail</span>
            Message Doctor
          </button>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Health Activity (8 cols) */}
        <div className="md:col-span-8 glass-panel rounded-xl p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-m3-primary">
                monitor_heart
              </span>
              Health Activity
            </h3>
            <button className="text-m3-primary text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] hover:underline">
              View Details
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
            {/* Heart Rate Widget */}
            <div className="bg-m3-surface/50 rounded-lg p-5 border border-[var(--glass-border)] flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-on-surface-variant uppercase">
                    {HEALTH_METRICS.heartRate.label}
                  </p>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-[2.5rem] leading-[1.2] font-[700] text-m3-on-surface">
                      {HEALTH_METRICS.heartRate.value}
                    </span>
                    <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant">
                      {HEALTH_METRICS.heartRate.unit}
                    </span>
                  </div>
                </div>
                <div className="px-2 py-1 rounded-md bg-m3-secondary-container text-m3-on-secondary-container text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">
                    arrow_downward
                  </span>
                  {HEALTH_METRICS.heartRate.change}
                </div>
              </div>
              {/* Sparkline */}
              <div className="w-full h-16 flex items-end gap-1 opacity-70">
                {HEART_RATE_BARS.map((h, i) => (
                  <div
                    key={i}
                    className="w-full bg-m3-primary rounded-t-sm"
                    style={{
                      height: `${h}%`,
                      opacity: 0.2 + (h / 100) * 0.8,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Steps Widget */}
            <div className="bg-m3-surface/50 rounded-lg p-5 border border-[var(--glass-border)] flex flex-col justify-between relative">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-on-surface-variant uppercase">
                    {HEALTH_METRICS.steps.label}
                  </p>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-[2.5rem] leading-[1.2] font-[700] text-m3-on-surface">
                      {HEALTH_METRICS.steps.value}
                    </span>
                    <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant">
                      {HEALTH_METRICS.steps.unit}
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-m3-primary text-[32px] opacity-20 absolute right-6 top-6">
                  directions_walk
                </span>
              </div>
              {/* Progress Bar */}
              <div className="w-full">
                <div className="flex justify-between text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-on-surface-variant mb-2">
                  <span>Progress</span>
                  <span>{HEALTH_METRICS.steps.progress}%</span>
                </div>
                <div className="h-2 w-full bg-m3-surface-variant rounded-full overflow-hidden">
                  <div
                    className="h-full bg-m3-primary rounded-full"
                    style={{ width: `${HEALTH_METRICS.steps.progress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Visit (4 cols) */}
        <div className="md:col-span-4 glass-panel rounded-xl p-6 relative overflow-hidden">
          {/* Decorative blur */}
          <div className="absolute -right-10 -top-10 w-32 h-32 bg-m3-primary-fixed opacity-30 blur-2xl rounded-full" />
          <h3 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-m3-primary">
              event
            </span>
            Next Visit
          </h3>
          <div className="flex flex-col gap-4 relative z-10">
            <div className="flex gap-4 items-start">
              <div className="w-14 h-14 rounded-xl bg-m3-primary-container text-m3-on-primary-container flex flex-col items-center justify-center shrink-0">
                <span className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] uppercase opacity-80 leading-none">
                  {NEXT_VISIT.month}
                </span>
                <span className="text-[1.5rem] leading-[1.3] font-[600] leading-none mt-1">
                  {NEXT_VISIT.dayNumber}
                </span>
              </div>
              <div>
                <h4 className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface text-lg">
                  {NEXT_VISIT.title}
                </h4>
                <p className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant mt-1">
                  {NEXT_VISIT.doctorName} • {NEXT_VISIT.specialty}
                </p>
                <div className="flex items-center gap-1 text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant mt-2">
                  <span className="material-symbols-outlined text-[16px]">
                    schedule
                  </span>
                  {NEXT_VISIT.timeRange}
                </div>
              </div>
            </div>
            <div className="mt-2 flex gap-2">
              <button className="flex-1 py-2 rounded-lg border border-m3-outline-variant text-m3-on-surface text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] hover:bg-m3-surface transition-colors">
                Reschedule
              </button>
              <button className="flex-1 py-2 rounded-lg bg-m3-primary text-white text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] shadow-sm hover:bg-m3-primary-container transition-colors">
                Check-in
              </button>
            </div>
          </div>
        </div>

        {/* Recent Labs (6 cols) */}
        <div className="md:col-span-6 glass-panel rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-m3-primary">
                science
              </span>
              Recent Labs
            </h3>
            <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant">
              Last drawn: Oct 15
            </span>
          </div>
          <div className="flex flex-col gap-3">
            {RECENT_LABS.map((lab) => (
              <div
                key={lab.id}
                className="flex items-center justify-between p-3 rounded-lg bg-m3-surface/40 border border-white/30 hover:bg-m3-surface/80 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-m3-secondary-container text-m3-on-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[16px]">
                      {lab.icon}
                    </span>
                  </div>
                  <div>
                    <p className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface">
                      {lab.name}
                    </p>
                    <p className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant">
                      {lab.description}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-2 py-1 rounded text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] ${
                    lab.status === "normal"
                      ? "bg-m3-secondary-container text-m3-on-secondary-container"
                      : "bg-m3-tertiary-container/20 text-m3-tertiary"
                  }`}
                >
                  {lab.status === "normal" ? "Normal" : "Review"}
                </span>
              </div>
            ))}
          </div>
          <Link
            href="/patient/medical-records"
            className="w-full mt-4 py-2 text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-primary hover:bg-m3-surface/50 rounded-lg transition-colors border border-transparent hover:border-m3-outline-variant/30 block text-center"
          >
            View All Records
          </Link>
        </div>

        {/* My Care Team (6 cols) */}
        <div className="md:col-span-6 glass-panel rounded-xl p-6">
          <h3 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-m3-primary">
              groups
            </span>
            My Care Team
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {CARE_TEAM.map((doctor) => (
              <div
                key={doctor.id}
                className="p-4 rounded-lg border border-m3-outline-variant/30 bg-m3-surface/30 flex items-center gap-4"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={doctor.name}
                  className="w-12 h-12 rounded-full object-cover shadow-sm"
                  src={doctor.avatar}
                />
                <div>
                  <p className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface">
                    {doctor.name}
                  </p>
                  <p className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant">
                    {doctor.specialty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
