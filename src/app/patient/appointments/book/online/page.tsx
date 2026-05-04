"use client";

import React, { useState } from "react";
import { PatientLayoutShell } from "@/components/patient";
import { ONLINE_SPECIALTIES, ONLINE_DOCTORS } from "@/lib/patient-data";

export default function BookOnlineMeetingPage() {
  const [activeSpecialty, setActiveSpecialty] = useState("All Specialties");

  return (
    <PatientLayoutShell
      mainClassName="flex-1 p-6 lg:p-8 overflow-y-auto"
      topbar={
        <header className="flex justify-between items-center w-full h-16 px-6 bg-white/70 backdrop-blur-lg border-b border-slate-100 shadow-sm text-sm font-medium sticky top-0 z-40">
          <div className="hidden md:flex items-center flex-1 max-w-md relative">
            <span className="material-symbols-outlined absolute left-3 text-m3-outline">search</span>
            <input
              className="w-full pl-10 pr-4 py-2 rounded-full bg-m3-surface-container-low border-m3-outline-variant focus:border-m3-primary focus:ring-1 focus:ring-m3-primary transition-colors text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface placeholder:text-m3-outline"
              placeholder="Search doctors, specialties, or symptoms..."
              type="text"
            />
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden sm:flex items-center gap-1">
              <button className="p-2 rounded-full text-slate-600 hover:text-teal-500 transition-colors">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <button className="p-2 rounded-full text-slate-600 hover:text-teal-500 transition-colors">
                <span className="material-symbols-outlined">chat_bubble</span>
              </button>
            </div>
            <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-m3-primary text-white text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] hover:bg-m3-primary-container transition-colors shadow-sm">
              <span className="material-symbols-outlined text-sm">add</span>
              New Appointment
            </button>
            <div className="w-8 h-8 rounded-full bg-m3-surface-container-high overflow-hidden border border-m3-outline-variant cursor-pointer ml-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="User" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHypK_9b9xQ-eavS8cOLYF5jiaB4jy5Z7hUSOJe-52Mu8iPRELiKiC_icpCFAA4oYW9zhv3fkYwtaTFovdqweEe2p97_Ut4EKOJrrKjdKvuEafkVKdtHNHzSZVXWwY5DG3Rvk9-0ov_gXquPBN8xfMBnt_vC68x8DHiwqQlMBo6nu533ykGO_mii6VGVxenHDeMjGQ5tLJ2y5x01dzMDDxw1GqDqSfemoIgdBgEKimkxmt-hZdaMG9ewuOtHXhq3eZuET-IPMppjU0" />
            </div>
          </div>
        </header>
      }
    >
      {/* Page Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-[2rem] leading-[1.25] font-[600] text-m3-on-surface tracking-tight mb-2">
            Book Virtual Consultation
          </h2>
          <p className="text-[1rem] leading-[1.5] font-[400] text-m3-secondary max-w-2xl">
            Find the right specialist and schedule a secure, high-definition video meeting from the comfort of your home.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-primary bg-m3-primary-fixed/20 px-4 py-2 rounded-full border border-m3-primary-fixed">
            <span className="material-symbols-outlined text-sm fill-icon" style={{ fontVariationSettings: "'FILL' 1" }}>videocam</span>
            Telehealth Ready
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-panel rounded-2xl p-6 mb-8 flex flex-col gap-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-m3-primary">tune</span>
          <h3 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface">Filter by Specialty</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {ONLINE_SPECIALTIES.map((spec) => (
            <button
              key={spec}
              onClick={() => setActiveSpecialty(spec)}
              className={`px-5 py-2.5 rounded-full text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] transition-all ${
                activeSpecialty === spec
                  ? "bg-m3-primary text-white shadow-sm"
                  : "bg-white border border-m3-outline-variant text-m3-on-surface-variant hover:border-m3-primary hover:text-m3-primary"
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-m3-outline-variant/30">
          <div className="flex flex-col gap-2">
            <label className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-secondary">Availability</label>
            <select className="w-full rounded-lg bg-m3-surface-container-low border-m3-outline-variant focus:border-m3-primary focus:ring-1 focus:ring-m3-primary text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface">
              <option>Any Time</option>
              <option>Today</option>
              <option>This Week</option>
              <option>Weekends</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-secondary">Language</label>
            <select className="w-full rounded-lg bg-m3-surface-container-low border-m3-outline-variant focus:border-m3-primary focus:ring-1 focus:ring-m3-primary text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface">
              <option>English</option>
              <option>Spanish</option>
              <option>Mandarin</option>
              <option>French</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-secondary">Gender</label>
            <select className="w-full rounded-lg bg-m3-surface-container-low border-m3-outline-variant focus:border-m3-primary focus:ring-1 focus:ring-m3-primary text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface">
              <option>No Preference</option>
              <option>Female</option>
              <option>Male</option>
            </select>
          </div>
        </div>
      </div>

      {/* Doctor Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {ONLINE_DOCTORS.map((doctor, idx) => (
          <div key={doctor.id} className="glass-panel rounded-2xl p-6 flex flex-col gap-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-m3-primary/5 rounded-bl-[100px] -z-10 transition-transform group-hover:scale-110" />
            <div className="flex gap-6 items-start">
              <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-white shadow-sm shrink-0 relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt={doctor.name} className="w-full h-full object-cover" src={doctor.avatar} />
                <div className="absolute bottom-1 right-1 w-4 h-4 bg-m3-secondary-container rounded-full border-2 border-white" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface">{doctor.name}</h3>
                  <div className="flex items-center gap-1 bg-m3-surface-container-low px-2 py-1 rounded-md">
                    <span className="material-symbols-outlined text-sm text-m3-tertiary-container fill-icon" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface">{doctor.rating}</span>
                    <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-secondary">({doctor.reviewCount})</span>
                  </div>
                </div>
                <p className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-primary mb-3">{doctor.specialtyLabel}</p>
                <p className="text-[0.875rem] leading-[1.5] font-[400] text-m3-secondary line-clamp-2 mb-4">{doctor.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {doctor.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 rounded bg-m3-surface-container border border-m3-outline-variant/50 text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-on-surface-variant">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Availability & Action */}
            <div className="bg-white/50 rounded-xl p-4 border border-white/40">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-secondary flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">schedule</span> Next Available
                </span>
              </div>
              <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                {doctor.availableSlots.map((slot, si) => (
                  <button
                    key={slot}
                    className={`px-4 py-2 rounded-lg border text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] min-w-fit transition-colors ${
                      si === 0 && idx === 0
                        ? "bg-m3-primary-fixed/30 border-m3-primary text-m3-primary-container hover:bg-m3-primary hover:text-white"
                        : "bg-white border-m3-outline-variant text-m3-on-surface-variant hover:border-m3-primary hover:text-m3-primary"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              {idx === 0 ? (
                <button className="w-full py-3 rounded-xl bg-m3-primary text-white text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] flex items-center justify-center gap-2 hover:bg-m3-primary-container shadow-md shadow-m3-primary/20 transition-all">
                  <span className="material-symbols-outlined">videocam</span>
                  Start Virtual Consultation
                </button>
              ) : (
                <button className="w-full py-3 rounded-xl bg-m3-surface-container border border-m3-outline-variant text-m3-on-surface text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] flex items-center justify-center gap-2 hover:border-m3-primary hover:text-m3-primary transition-all">
                  <span className="material-symbols-outlined">calendar_month</span>
                  Schedule for Later
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </PatientLayoutShell>
  );
}
