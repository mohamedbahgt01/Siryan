"use client";

import React from "react";
import { DashboardLayout } from "@/components/layouts/dashboard-layout";

const heartRateTrendHeights = Array.from(
  { length: 30 },
  (_, i) => 30 + Math.sin(i * 0.5) * 20 + ((i * 17) % 15),
);

export default function HealthAnalyticsPage() {
  const mockData = [
    { label: "Resting Heart Rate", value: "68 bpm", trend: "↓ 2 bpm this week", color: "text-m3-primary" },
    { label: "Blood Pressure", value: "125/82 mmHg", trend: "Stable", color: "text-m3-secondary" },
    { label: "Blood Glucose", value: "95 mg/dL", trend: "↓ 5 mg/dL", color: "text-m3-primary" },
    { label: "Cholesterol", value: "190 mg/dL", trend: "↑ 3 mg/dL", color: "text-m3-tertiary" },
  ];

  return (
    <DashboardLayout role="patient" title="Health Analytics">
      <div className="max-w-6xl">
        <div className="mb-8">
          <h2 className="text-[2rem] leading-[1.25] font-[600] text-m3-on-surface mb-1">
            Health Analytics
          </h2>
          <p className="text-[1rem] leading-[1.5] font-[400] text-m3-on-surface-variant">
            Track your health metrics and trends over time.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {mockData.map((m) => (
            <div key={m.label} className="glass-panel rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-m3-primary/5 rounded-bl-full" />
              <p className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-on-surface-variant uppercase mb-2">
                {m.label}
              </p>
              <p className={`text-[2rem] leading-[1.25] font-[600] ${m.color} mb-1`}>{m.value}</p>
              <p className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant">{m.trend}</p>
            </div>
          ))}
        </div>

        {/* Chart Placeholder */}
        <div className="glass-panel rounded-xl p-6 mb-6">
          <h3 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-m3-primary">trending_up</span>
            Heart Rate Trend (Last 30 Days)
          </h3>
          <div className="h-64 bg-m3-surface-container-low rounded-lg border border-m3-outline-variant/30 flex items-end p-4 gap-1">
            {heartRateTrendHeights.map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-m3-primary/30 hover:bg-m3-primary/60 rounded-t transition-colors cursor-crosshair"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        {/* BP Chart */}
        <div className="glass-panel rounded-xl p-6">
          <h3 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-m3-tertiary">monitor_heart</span>
            Blood Pressure History
          </h3>
          <div className="h-48 bg-m3-surface-container-low rounded-lg border border-m3-outline-variant/30 flex items-end p-4 gap-2">
            {[120, 125, 118, 130, 122, 128, 125, 119, 126, 124, 121, 127].map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-m3-tertiary/30 hover:bg-m3-tertiary/60 rounded-t transition-colors cursor-crosshair"
                  style={{ height: `${(v / 140) * 100}%` }}
                />
                <span className="text-[10px] text-m3-outline">{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
