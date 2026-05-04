"use client";

import React from "react";
import { PatientLayoutShell } from "@/components/patient";
import {
  TIMELINE_EVENTS,
  PRESCRIPTION_DETAIL,
  BP_TREND_BARS,
} from "@/lib/patient-data";

export default function MedicalRecordsPage() {
  return (
    <PatientLayoutShell
      mainClassName="flex gap-8 h-[calc(100vh-4rem)] overflow-hidden px-8 pb-0 pt-8"
      topbar={
        <header className="flex justify-between items-center w-full h-16 px-6 bg-white/70 backdrop-blur-lg border-b border-white/20 shadow-sm text-sm font-medium sticky top-0 z-40">
          <div className="flex items-center gap-8">
            <div className="relative w-64 hidden lg:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-m3-outline">search</span>
              <input
                className="w-full bg-white border border-m3-outline-variant focus:border-m3-primary rounded-full py-1.5 pl-10 pr-4 text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface focus:outline-none focus:ring-1 focus:ring-m3-primary transition-colors"
                placeholder="Search records..."
                type="text"
              />
            </div>
            <nav className="hidden md:flex items-center gap-1 h-full">
              <a className="h-full flex items-center px-4 text-sm font-medium text-slate-600 hover:text-teal-500 transition-colors" href="#">Patients</a>
              <a className="h-full flex items-center px-4 text-sm font-medium text-teal-600 border-b-2 border-teal-600 pb-1" href="#">Staff</a>
              <a className="h-full flex items-center px-4 text-sm font-medium text-slate-600 hover:text-teal-500 transition-colors" href="#">Inventory</a>
              <a className="h-full flex items-center px-4 text-sm font-medium text-slate-600 hover:text-teal-500 transition-colors" href="#">Reports</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-2 bg-m3-primary hover:bg-m3-primary-container text-white text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] py-2 px-4 rounded-lg transition-colors shadow-sm">
              <span className="material-symbols-outlined text-[18px]">add</span>
              New Appointment
            </button>
            <div className="flex items-center gap-2 border-l border-m3-outline-variant/30 pl-4">
              <button className="w-8 h-8 rounded-full flex items-center justify-center text-m3-outline hover:text-m3-primary hover:bg-m3-primary/5 transition-colors">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <button className="w-8 h-8 rounded-full flex items-center justify-center text-m3-outline hover:text-m3-primary hover:bg-m3-primary/5 transition-colors">
                <span className="material-symbols-outlined">chat_bubble</span>
              </button>
              <button className="w-8 h-8 rounded-full flex items-center justify-center text-m3-outline hover:text-m3-primary hover:bg-m3-primary/5 transition-colors">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="User" className="w-full h-full rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYaW-0Am1Gyue0e6l9Iuf9i3IOEAliaYTTxGklmxXFpq7QlYLPCERaxkDnU_YBAakrGPYo04VtcJEgPze8ci56ifwosoEDc6zArshfk6Homx6JYQrdzIIQ9uBX2IYjH_o6JX3livj2PSA2yUjCWoGGYN67thd7kgHORMTbsnu1ttv0B1PbKpdD-dPYQ_PLaWgYIbfLf5qdZDtSa7ZhhCCuqFCOxUJdtf7PnpvWLMBCH8VrouvgXiu2shgLCVWTUweEy2wKX-nb7R6e" />
              </button>
            </div>
          </div>
        </header>
      }
    >
      {/* Timeline Column */}
      <div className="flex-1 flex flex-col h-full max-w-3xl">
        <div className="mb-6 flex justify-between items-end shrink-0">
          <div>
            <h2 className="text-[2rem] leading-[1.25] font-[600] text-m3-on-surface mb-1">Patient History</h2>
            <p className="text-[1rem] leading-[1.5] font-[400] text-m3-on-surface-variant">
              Comprehensive timeline of medical events for Sarah Jenkins.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-full border border-m3-outline-variant bg-white/50 backdrop-blur-sm text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface flex items-center gap-2 hover:bg-white transition-colors">
              <span className="material-symbols-outlined text-[18px]">filter_list</span>
              Filter
            </button>
          </div>
        </div>

        <div className="relative flex-1 overflow-y-auto pr-4 custom-scrollbar pb-24">
          {/* Timeline Line */}
          <div className="absolute left-6 top-4 bottom-0 w-px bg-m3-outline-variant/50" />

          <div className="space-y-6">
            {TIMELINE_EVENTS.map((event) => (
              <div key={event.id} className="relative pl-16 group cursor-pointer">
                {/* Timeline dot */}
                {event.isActive ? (
                  <div className="absolute left-[1.125rem] top-6 w-3 h-3 rounded-full bg-white border-2 border-m3-primary shadow-sm z-10" />
                ) : event.id === "1" ? (
                  <div className="absolute left-4 top-6 w-4 h-4 rounded-full bg-m3-primary border-4 border-white shadow-sm z-10 group-hover:scale-125 transition-transform" />
                ) : (
                  <div className="absolute left-[1.125rem] top-6 w-3 h-3 rounded-full bg-white border-2 border-m3-outline-variant shadow-sm z-10 group-hover:border-m3-primary transition-colors" />
                )}

                {/* Connector line */}
                <div className={`absolute left-[2.25rem] top-8 w-8 h-px ${
                  event.isActive ? "bg-m3-primary/50" : "bg-m3-outline-variant/50 group-hover:bg-m3-primary/50"
                } transition-colors`} />

                {/* Card */}
                <div className={`backdrop-blur-md rounded-xl p-6 border shadow-[0_4px_24px_0_rgba(0,64,64,0.03)] transition-all relative overflow-hidden ${
                  event.isActive
                    ? "bg-m3-primary/5 border-m3-primary/40 shadow-[0_8px_32px_0_rgba(0,101,101,0.08)]"
                    : "bg-white/70 border-white/40 hover:shadow-[0_8px_32px_0_rgba(0,64,64,0.08)] group-hover:border-m3-primary/30"
                }`}>
                  {/* Active bar */}
                  {event.isActive ? (
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-m3-primary rounded-l-xl" />
                  ) : (
                    <div className="absolute top-0 left-0 w-1 h-full bg-m3-primary rounded-l-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}

                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg ${event.iconBg} flex items-center justify-center ${event.iconColor}`}>
                        <span className="material-symbols-outlined fill-icon" style={{ fontVariationSettings: "'FILL' 1" }}>{event.icon}</span>
                      </div>
                      <div>
                        <h3 className="text-[1.125rem] leading-[1.3] font-[600] text-m3-on-surface">{event.title}</h3>
                        <p className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant">{event.category} • {event.provider}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`block text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] ${event.isActive ? "text-m3-primary" : "text-m3-on-surface"}`}>{event.date}</span>
                      <span className="block text-[0.875rem] leading-[1.5] font-[400] text-m3-outline">{event.time}</span>
                    </div>
                  </div>

                  {event.description && (
                    <p className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface mt-2 mb-4">{event.description}</p>
                  )}

                  <div className="mt-4 flex gap-2">
                    {event.badges.map((badge) => {
                      const variantClasses = {
                        success: "bg-m3-secondary/10 text-m3-secondary",
                        info: "bg-m3-surface-container-high text-m3-on-surface-variant",
                        warning: "bg-m3-tertiary/10 text-m3-tertiary",
                        active: "bg-m3-primary-container/20 text-m3-primary-container",
                      };
                      return (
                        <span
                          key={badge.label}
                          className={`px-2.5 py-1 rounded-md text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] inline-flex items-center gap-1 ${variantClasses[badge.variant]}`}
                        >
                          {badge.icon && <span className="material-symbols-outlined text-[14px]">{badge.icon}</span>}
                          {badge.label}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Details Panel */}
      <div className="w-96 shrink-0 h-full flex flex-col bg-white/80 backdrop-blur-xl border border-white/40 rounded-2xl shadow-[0_8px_32px_0_rgba(0,64,64,0.06)] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-m3-outline-variant/30 bg-white/50">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-m3-primary/10 flex items-center justify-center text-m3-primary mb-2">
              <span className="material-symbols-outlined text-[24px] fill-icon" style={{ fontVariationSettings: "'FILL' 1" }}>prescriptions</span>
            </div>
            <div className="flex gap-2">
              <button className="w-8 h-8 rounded-full flex items-center justify-center text-m3-outline hover:text-m3-primary hover:bg-m3-primary/5 transition-colors">
                <span className="material-symbols-outlined text-[18px]">print</span>
              </button>
              <button className="w-8 h-8 rounded-full flex items-center justify-center text-m3-outline hover:text-m3-primary hover:bg-m3-primary/5 transition-colors">
                <span className="material-symbols-outlined text-[18px]">more_vert</span>
              </button>
            </div>
          </div>
          <h2 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface mb-1">{PRESCRIPTION_DETAIL.name}</h2>
          <p className="text-[1rem] leading-[1.5] font-[400] text-m3-on-surface-variant">{PRESCRIPTION_DETAIL.form}</p>
          <div className="mt-3 inline-flex px-3 py-1 bg-m3-primary-container/20 text-m3-primary-container rounded-full text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-m3-primary-container" />
            {PRESCRIPTION_DETAIL.status}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {/* Dosage Grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "DOSAGE", value: PRESCRIPTION_DETAIL.dosage },
              { label: "FREQUENCY", value: PRESCRIPTION_DETAIL.frequency },
              { label: "QUANTITY", value: PRESCRIPTION_DETAIL.quantity },
              { label: "REFILLS", value: PRESCRIPTION_DETAIL.refills },
            ].map((item) => (
              <div key={item.label} className="bg-m3-surface/50 rounded-xl p-4 border border-m3-outline-variant/20">
                <span className="block text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-outline mb-1">{item.label}</span>
                <span className="block text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface">{item.value}</span>
              </div>
            ))}
          </div>

          {/* Instructions */}
          <div>
            <h4 className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-m3-primary">info</span>
              Patient Instructions
            </h4>
            <p className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant bg-m3-surface/50 p-4 rounded-xl border border-m3-outline-variant/20">
              {PRESCRIPTION_DETAIL.instructions}
            </p>
          </div>

          {/* Provider */}
          <div>
            <h4 className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface mb-3">Prescribing Provider</h4>
            <div className="flex items-center gap-3 p-3 rounded-xl border border-m3-outline-variant/30 hover:bg-white/50 transition-colors cursor-pointer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={PRESCRIPTION_DETAIL.provider.name} className="w-10 h-10 rounded-full" src={PRESCRIPTION_DETAIL.provider.avatar} />
              <div>
                <span className="block text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface">{PRESCRIPTION_DETAIL.provider.name}</span>
                <span className="block text-[0.875rem] leading-[1.5] font-[400] text-m3-outline">{PRESCRIPTION_DETAIL.provider.specialty}</span>
              </div>
            </div>
          </div>

          {/* BP Trend Chart */}
          <div>
            <h4 className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-m3-primary">trending_up</span>
              BP Monitoring Trend
            </h4>
            <div className="h-32 bg-white border border-m3-outline-variant/30 rounded-xl relative overflow-hidden p-4 flex items-end gap-2">
              {BP_TREND_BARS.map((h, i) => (
                <div
                  key={i}
                  className={`w-full rounded-t-sm ${
                    i === 3 ? "bg-m3-primary/40 border-t-2 border-m3-primary" : "bg-m3-primary/20"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
              <div className="absolute top-1/2 left-0 w-full h-px border-t border-dashed border-m3-outline-variant/50" />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-m3-outline-variant/30 bg-white/80 backdrop-blur-md">
          <button className="w-full bg-white border border-m3-primary text-m3-primary hover:bg-m3-primary/5 text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[18px]">edit_note</span>
            Update Notes
          </button>
        </div>
      </div>
    </PatientLayoutShell>
  );
}
