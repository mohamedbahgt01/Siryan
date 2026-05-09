"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layouts/dashboard-layout";
import { PATIENT_APPOINTMENTS } from "@/lib/patient-data";

const TABS = ["Upcoming", "Completed", "Cancelled"] as const;

export default function AppointmentsPage() {
  const [activeTab, setActiveTab] = useState<string>("Upcoming");

  return (
    <DashboardLayout
      role="patient"
      title="Appointments"
      mainClassName="flex-1 p-6 lg:p-8 lg:px-10 max-w-7xl mx-auto w-full"
    >
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-[2rem] leading-[1.25] font-[600] text-m3-on-surface mb-1">
            Appointments
          </h2>
          <p className="text-[1rem] leading-[1.5] font-[400] text-m3-on-surface-variant">
            Manage your clinical schedule and consultations.
          </p>
        </div>
      </div>

      {/* Filters & Tabs */}
      <div className="glass-panel rounded-xl p-4 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Tabs */}
        <div className="flex p-1 bg-m3-surface-container-high rounded-lg self-start">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-md text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] transition-colors ${
                activeTab === tab
                  ? "bg-m3-surface text-m3-primary shadow-sm border border-m3-outline-variant/30"
                  : "text-m3-on-surface-variant hover:text-m3-on-surface"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-m3-outline text-[20px]">
              calendar_month
            </span>
            <select className="pl-10 pr-8 py-2 bg-m3-surface border border-m3-outline-variant rounded-lg text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface focus:border-m3-primary focus:ring-1 focus:ring-m3-primary appearance-none cursor-pointer">
              <option>Next 7 Days</option>
              <option>This Month</option>
              <option>Next Month</option>
              <option>Custom Range</option>
            </select>
          </div>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-m3-outline text-[20px]">
              domain
            </span>
            <select className="pl-10 pr-8 py-2 bg-m3-surface border border-m3-outline-variant rounded-lg text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface focus:border-m3-primary focus:ring-1 focus:ring-m3-primary appearance-none cursor-pointer">
              <option>All Departments</option>
              <option>Cardiology</option>
              <option>Neurology</option>
              <option>General Practice</option>
            </select>
          </div>
        </div>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {PATIENT_APPOINTMENTS.map((appt) => (
          <div
            key={appt.id}
            className={`glass-panel rounded-xl p-6 transition-all hover:shadow-[0_8px_32px_0_rgba(0,106,106,0.1)] border-l-4 group ${
              appt.type === "in-person"
                ? "border-l-m3-primary"
                : "border-l-m3-secondary"
            }`}
          >
            <div className="flex flex-col lg:flex-row justify-between gap-6">
              <div className="flex items-start gap-4 flex-1">
                {/* Doctor Avatar */}
                <div className="w-12 h-12 rounded-full overflow-hidden bg-m3-surface-container flex-shrink-0 border border-m3-outline-variant flex items-center justify-center">
                  {appt.doctorAvatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      alt={`${appt.doctorName} profile`}
                      className="w-full h-full object-cover"
                      src={appt.doctorAvatar}
                    />
                  ) : (
                    <span className="text-[1.5rem] leading-[1.3] font-[600] text-m3-outline">
                      {appt.doctorInitials}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface flex items-center gap-2">
                    {appt.doctorName}
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-m3-secondary-container text-m3-on-secondary-container text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-[10px]">
                      {appt.specialtyBadge}
                    </span>
                  </h3>
                  <p className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant mt-1">
                    {appt.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 mt-4">
                    <div className="flex items-center gap-1.5 text-m3-on-surface-variant bg-m3-surface-container-low px-2.5 py-1 rounded-md">
                      <span className="material-symbols-outlined text-[16px]">
                        calendar_today
                      </span>
                      <span className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600]">
                        {appt.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-m3-on-surface-variant bg-m3-surface-container-low px-2.5 py-1 rounded-md">
                      <span className="material-symbols-outlined text-[16px]">
                        schedule
                      </span>
                      <span className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600]">
                        {appt.time}
                      </span>
                    </div>
                    {appt.type === "in-person" ? (
                      <div className="flex items-center gap-1.5 text-m3-primary-container bg-m3-primary-fixed/20 px-2.5 py-1 rounded-md">
                        <span className="material-symbols-outlined text-[16px]">
                          local_hospital
                        </span>
                        <span className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600]">
                          In-Person • {appt.location}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-m3-tertiary bg-m3-tertiary-fixed/40 px-2.5 py-1 rounded-md">
                        <span className="material-symbols-outlined text-[16px]">
                          videocam
                        </span>
                        <span className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600]">
                          Virtual Telehealth
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-3 border-t lg:border-t-0 lg:border-l border-m3-outline-variant/30 pt-4 lg:pt-0 lg:pl-6">
                {appt.type === "in-person" ? (
                  <>
                    <button className="w-full lg:w-auto px-5 py-2 bg-m3-surface border border-m3-outline text-m3-on-surface rounded-full text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] hover:bg-m3-surface-container transition-colors flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-[18px]">
                        edit_calendar
                      </span>
                      Reschedule
                    </button>
                    <button className="w-full lg:w-auto px-5 py-2 text-m3-error hover:bg-m3-error-container/50 rounded-full text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] transition-colors">
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button className="w-full lg:w-auto px-5 py-2 bg-m3-surface border border-m3-outline text-m3-on-surface rounded-full text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] hover:bg-m3-surface-container transition-colors flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-[18px]">
                        videocam
                      </span>
                      Join Call
                    </button>
                    <button className="flex-1 lg:flex-none px-3 py-2 text-m3-on-surface-variant hover:bg-m3-surface-variant rounded-full text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] transition-colors">
                      Reschedule
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-8 px-2">
        <p className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant">
          Showing 1 to 2 of 12 appointments
        </p>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-m3-outline-variant text-m3-outline opacity-50 cursor-not-allowed">
            <span className="material-symbols-outlined text-[18px]">
              chevron_left
            </span>
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-m3-primary text-white text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600]">
            1
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-m3-outline-variant text-m3-on-surface hover:bg-m3-surface-container transition-colors text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600]">
            2
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-m3-outline-variant text-m3-on-surface hover:bg-m3-surface-container transition-colors text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600]">
            3
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-m3-outline-variant text-m3-on-surface hover:bg-m3-surface-container transition-colors">
            <span className="material-symbols-outlined text-[18px]">
              chevron_right
            </span>
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
