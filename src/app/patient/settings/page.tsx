"use client";

import React from "react";
import { DashboardLayout } from "@/components/layouts/dashboard-layout";

export default function PatientSettingsPage() {
  return (
    <DashboardLayout role="patient" title="Settings">
      <div className="max-w-4xl">
        <h2 className="text-[2rem] leading-[1.25] font-[600] text-m3-on-surface mb-1">
          Settings
        </h2>
        <p className="text-[1rem] leading-[1.5] font-[400] text-m3-on-surface-variant mb-8">
          Manage your account preferences and notifications.
        </p>

        <div className="space-y-6">
          {/* Profile Section */}
          <div className="glass-panel rounded-xl p-6">
            <h3 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-m3-primary">person</span>
              Profile Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-on-surface-variant uppercase block mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue="Sarah Jenkins"
                  className="w-full rounded-lg bg-m3-surface-container-low border border-m3-outline-variant focus:border-m3-primary focus:ring-1 focus:ring-m3-primary text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface px-4 py-2.5"
                />
              </div>
              <div>
                <label className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-on-surface-variant uppercase block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  defaultValue="sarah.jenkins@email.com"
                  className="w-full rounded-lg bg-m3-surface-container-low border border-m3-outline-variant focus:border-m3-primary focus:ring-1 focus:ring-m3-primary text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface px-4 py-2.5"
                />
              </div>
              <div>
                <label className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-on-surface-variant uppercase block mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  defaultValue="+1 (555) 123-4567"
                  className="w-full rounded-lg bg-m3-surface-container-low border border-m3-outline-variant focus:border-m3-primary focus:ring-1 focus:ring-m3-primary text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface px-4 py-2.5"
                />
              </div>
              <div>
                <label className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-on-surface-variant uppercase block mb-2">
                  Date of Birth
                </label>
                <input
                  type="text"
                  defaultValue="March 15, 1988"
                  className="w-full rounded-lg bg-m3-surface-container-low border border-m3-outline-variant focus:border-m3-primary focus:ring-1 focus:ring-m3-primary text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface px-4 py-2.5"
                />
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="glass-panel rounded-xl p-6">
            <h3 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-m3-primary">notifications</span>
              Notification Preferences
            </h3>
            <div className="space-y-4">
              {[
                { label: "Appointment Reminders", desc: "Get reminded before upcoming visits" },
                { label: "Lab Results", desc: "Receive alerts when new results are available" },
                { label: "Prescription Refills", desc: "Notifications when refills are due" },
                { label: "Health Tips", desc: "Weekly health and wellness recommendations" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-3 rounded-lg bg-m3-surface/40 border border-white/30">
                  <div>
                    <p className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface">{item.label}</p>
                    <p className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant">{item.desc}</p>
                  </div>
                  <div className="w-11 h-6 bg-m3-primary rounded-full relative cursor-pointer">
                    <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Save */}
          <div className="flex justify-end gap-3">
            <button className="px-6 py-2.5 rounded-lg border border-m3-outline-variant text-m3-on-surface text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] hover:bg-m3-surface transition-colors">
              Cancel
            </button>
            <button className="px-6 py-2.5 rounded-lg bg-m3-primary text-white text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] hover:bg-m3-primary-container transition-colors shadow-sm">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
