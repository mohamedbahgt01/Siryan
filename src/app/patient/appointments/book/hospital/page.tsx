"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PatientLayoutShell } from "@/components/patient";
import {
  BOOKING_STEPS,
  SELECTED_DOCTOR,
  MORNING_SLOTS,
  AFTERNOON_SLOTS,
  CALENDAR_DAYS,
} from "@/lib/patient-data";

const DAY_HEADERS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

export default function BookHospitalVisitPage() {
  const [selectedDay, setSelectedDay] = useState(18);
  const [selectedTime, setSelectedTime] = useState("10:00 AM");

  return (
    <PatientLayoutShell
      mainClassName="px-8 pb-12 pt-8"
      topbar={
        <header className="flex justify-between items-center w-full h-16 px-6 bg-white/70 backdrop-blur-lg border-b border-white/20 shadow-sm text-sm font-medium sticky top-0 z-40">
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2">
              <Image src="/images/siryan-icon.svg" alt="Siryan" width={28} height={28} />
              <span className="text-lg font-bold text-teal-600">Siryan</span>
            </div>
            <div className="relative hidden sm:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-m3-outline text-[20px]">
                search
              </span>
              <input
                className="pl-10 pr-4 py-1.5 bg-white border border-m3-outline-variant rounded-full text-[0.875rem] leading-[1.5] font-[400] focus:border-m3-primary focus:ring-1 focus:ring-m3-primary w-64 outline-none transition-all placeholder:text-m3-outline/70"
                placeholder="Search records, staff..."
                type="text"
              />
            </div>
          </div>
          <nav className="hidden lg:flex items-center gap-6 absolute left-1/2 -translate-x-1/2 h-full">
            <a className="text-teal-600 border-b-2 border-teal-600 pb-1 h-full flex items-center hover:text-teal-500 transition-colors" href="#">Patients</a>
            <a className="text-slate-600 h-full flex items-center hover:text-teal-500 transition-colors" href="#">Staff</a>
            <a className="text-slate-600 h-full flex items-center hover:text-teal-500 transition-colors" href="#">Inventory</a>
            <a className="text-slate-600 h-full flex items-center hover:text-teal-500 transition-colors" href="#">Reports</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/patient/appointments/book/hospital" className="hidden sm:flex items-center gap-2 bg-m3-primary text-white px-4 py-1.5 rounded-lg text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] hover:bg-m3-primary-container transition-colors shadow-sm">
              <span className="material-symbols-outlined text-[18px]">add</span>
              New Appointment
            </Link>
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 flex items-center justify-center rounded-full text-m3-outline hover:bg-m3-surface-variant transition-colors">
                <span className="material-symbols-outlined text-[20px]">notifications</span>
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded-full text-m3-outline hover:bg-m3-surface-variant transition-colors">
                <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
              </button>
              <div className="w-8 h-8 rounded-full bg-m3-surface-variant overflow-hidden border border-m3-outline-variant cursor-pointer ml-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="User" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6YeN_J719ViFdBcRD5CvSY3PTTdO-cf_qJ_YIsNtF8GbL4abSmcHdlAMYlf3VhOJi4AI7WwIlNVtFsiqnp2FsXlvW5IPjvbLL-75lywoXQ01Y21EITkyDI-tY49key99Q_tss6tW4bDTbr1YBMAm31hd5gnRBtam5JqXaEZ94St2tL9jDZeaDmOtWHm_KJlTjsDQOR6Ad3aInu_VuYmPMaHCZZrGik4xpxusGMXQl_08bg8fXZXPyaYeq7JCv3cSNeHAP-ZQI_7V8" />
              </div>
            </div>
          </div>
        </header>
      }
    >
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-m3-outline mb-2">
            <Link href="/patient/appointments" className="text-[0.875rem] leading-[1.5] font-[400] hover:text-m3-primary transition-colors">
              Appointments
            </Link>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface">Book New Visit</span>
          </div>
          <h1 className="text-[2.5rem] leading-[1.2] font-[700] text-m3-on-surface">Schedule an Appointment</h1>
          <p className="text-[1.125rem] leading-[1.6] font-[400] text-m3-on-surface-variant mt-2">
            Select your preferred date and time for your consultation.
          </p>
        </div>

        {/* Progress Stepper */}
        <div className="mb-10 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-m3-surface-container-high rounded-full z-0" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[66%] h-1 bg-m3-primary rounded-full z-0 transition-all duration-500" />
          <div className="relative z-10 flex justify-between">
            {BOOKING_STEPS.map((step, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                {step.status === "done" ? (
                  <div className="w-8 h-8 rounded-full bg-m3-primary text-white flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-[16px]">check</span>
                  </div>
                ) : step.status === "current" ? (
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-m3-primary text-m3-primary flex items-center justify-center shadow-sm relative">
                    <div className="w-2.5 h-2.5 rounded-full bg-m3-primary" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-m3-surface-container-highest text-m3-outline flex items-center justify-center">
                    <span className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600]">{i + 1}</span>
                  </div>
                )}
                <span className={`text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] ${
                  step.status === "current" ? "text-m3-primary" : step.status === "done" ? "text-m3-on-surface" : "text-m3-outline"
                }`}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* Main Booking Area */}
          <div className="xl:col-span-8 space-y-6">
            {/* Calendar Card */}
            <div className="glass-panel rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-m3-primary">calendar_month</span>
                  Select Date
                </h2>
                <div className="flex items-center gap-4">
                  <button className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-m3-surface-variant transition-colors text-m3-on-surface">
                    <span className="material-symbols-outlined">chevron_left</span>
                  </button>
                  <span className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface">October 2023</span>
                  <button className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-m3-surface-variant transition-colors text-m3-on-surface">
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-y-4 mb-2">
                {/* Days Header */}
                {DAY_HEADERS.map((day) => (
                  <div key={day} className="text-center text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-outline">
                    {day}
                  </div>
                ))}

                {/* Calendar Days */}
                {CALENDAR_DAYS.map((d) => (
                  <button
                    key={d.day}
                    onClick={() => d.available && setSelectedDay(d.day)}
                    className={`h-10 w-10 mx-auto rounded-full flex items-center justify-center text-[1rem] leading-[1.5] font-[400] relative transition-colors ${
                      d.day === selectedDay
                        ? "bg-m3-primary text-white shadow-md"
                        : d.available
                        ? "text-m3-on-surface hover:bg-m3-surface-variant bg-m3-surface-container"
                        : "text-m3-outline hover:bg-m3-surface-variant"
                    }`}
                  >
                    {d.day}
                    {d.dot && d.day !== selectedDay && (
                      <span className="absolute bottom-1 w-1 h-1 rounded-full bg-m3-secondary" />
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-4 justify-end border-t border-m3-surface-variant pt-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-m3-secondary" />
                  <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-outline">Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-m3-primary" />
                  <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-outline">Selected</span>
                </div>
              </div>
            </div>

            {/* Time Slot Picker */}
            <div className="glass-panel rounded-xl p-6">
              <h2 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-m3-primary">schedule</span>
                Available Times for Oct {selectedDay}
              </h2>
              <div className="space-y-6">
                {/* Morning */}
                <div>
                  <h3 className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-outline mb-3 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">light_mode</span>
                    Morning
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {MORNING_SLOTS.map((slot) => (
                      <button
                        key={slot.time}
                        disabled={!slot.available}
                        onClick={() => slot.available && setSelectedTime(slot.time)}
                        className={`px-4 py-2 rounded-lg border text-[0.875rem] leading-[1.5] font-[400] transition-colors ${
                          selectedTime === slot.time
                            ? "border-m3-primary bg-m3-primary-container/10 text-m3-primary shadow-sm relative overflow-hidden"
                            : !slot.available
                            ? "border-m3-outline-variant text-m3-outline bg-m3-surface-container-highest cursor-not-allowed opacity-60 line-through"
                            : "border-m3-outline-variant text-m3-on-surface bg-white hover:border-m3-primary hover:text-m3-primary"
                        }`}
                      >
                        {slot.time}
                        {selectedTime === slot.time && (
                          <span className="absolute inset-0 border-2 border-m3-primary rounded-lg pointer-events-none" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Afternoon */}
                <div>
                  <h3 className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-outline mb-3 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">wb_sunny</span>
                    Afternoon
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {AFTERNOON_SLOTS.map((slot) => (
                      <button
                        key={slot.time}
                        disabled={!slot.available}
                        onClick={() => slot.available && setSelectedTime(slot.time)}
                        className={`px-4 py-2 rounded-lg border text-[0.875rem] leading-[1.5] font-[400] transition-colors ${
                          selectedTime === slot.time
                            ? "border-m3-primary bg-m3-primary-container/10 text-m3-primary shadow-sm relative overflow-hidden"
                            : !slot.available
                            ? "border-m3-outline-variant text-m3-outline bg-m3-surface-container-highest cursor-not-allowed opacity-60 line-through"
                            : "border-m3-outline-variant text-m3-on-surface bg-white hover:border-m3-primary hover:text-m3-primary"
                        }`}
                      >
                        {slot.time}
                        {selectedTime === slot.time && (
                          <span className="absolute inset-0 border-2 border-m3-primary rounded-lg pointer-events-none" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-4">
              <Link href="/patient/appointments" className="px-6 py-2.5 rounded-lg border border-m3-primary text-m3-primary text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] hover:bg-m3-primary/5 transition-colors">
                Back
              </Link>
              <button className="px-6 py-2.5 rounded-lg bg-m3-primary text-white text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] hover:bg-m3-primary-container transition-colors shadow-sm flex items-center gap-2">
                Continue
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Side Panel */}
          <div className="xl:col-span-4 sticky top-24 space-y-6">
            {/* Doctor Summary */}
            <div className="glass-panel rounded-xl p-6 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-m3-primary-fixed/20 rounded-full blur-2xl" />
              <h3 className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-outline mb-4 uppercase tracking-wider">
                Selected Specialist
              </h3>
              <div className="flex gap-4 items-start mb-6">
                <div className="w-20 h-20 rounded-xl overflow-hidden shadow-sm border border-white/40 flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt={SELECTED_DOCTOR.name} className="w-full h-full object-cover" src={SELECTED_DOCTOR.avatar} />
                </div>
                <div>
                  <h4 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface mb-1">{SELECTED_DOCTOR.name}</h4>
                  <p className="text-[0.875rem] leading-[1.5] font-[400] text-m3-primary font-medium mb-2">{SELECTED_DOCTOR.specialtyLabel}</p>
                  <div className="flex items-center gap-1 text-m3-secondary">
                    <span className="material-symbols-outlined text-[16px] text-amber-500" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600]">{SELECTED_DOCTOR.rating}</span>
                    <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-outline">({SELECTED_DOCTOR.reviewCount} Reviews)</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3 pt-4 border-t border-m3-surface-variant">
                <div className="flex items-center gap-3 text-m3-on-surface-variant">
                  <span className="material-symbols-outlined text-[20px] text-m3-outline">location_on</span>
                  <span className="text-[0.875rem] leading-[1.5] font-[400]">{SELECTED_DOCTOR.location}</span>
                </div>
                <div className="flex items-center gap-3 text-m3-on-surface-variant">
                  <span className="material-symbols-outlined text-[20px] text-m3-outline">monetization_on</span>
                  <span className="text-[0.875rem] leading-[1.5] font-[400]">Consultation Fee: {SELECTED_DOCTOR.fee}</span>
                </div>
              </div>
            </div>

            {/* Appointment Summary */}
            <div className="glass-panel rounded-xl p-6 bg-m3-surface-container-low/50">
              <h3 className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface mb-4">Appointment Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-outline">Service</span>
                  <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface font-medium text-right">Initial Cardiac<br/>Consultation</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-outline">Date</span>
                  <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface font-medium">October {selectedDay}, 2023</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-outline">Time</span>
                  <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-primary font-bold">{selectedTime}</span>
                </div>
              </div>
              <div className="mt-6 p-3 rounded-lg bg-m3-secondary-container/30 border border-m3-secondary-container flex items-start gap-3">
                <span className="material-symbols-outlined text-m3-secondary mt-0.5">info</span>
                <p className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant text-xs leading-relaxed">
                  Please arrive 15 minutes early to complete any necessary paperwork. Cancellations must be made at least 24 hours in advance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PatientLayoutShell>
  );
}
