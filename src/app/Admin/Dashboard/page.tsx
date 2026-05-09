"use client";

import React from "react";
import { AppShell } from "@/components/layout/app-shell";
import { StatCard } from "@/components/dashboard/stat-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { DepartmentLoadCard } from "@/components/dashboard/department-load-card";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { AlertsPanel } from "@/components/dashboard/alerts-panel";
import {
  dashboardMetrics,
  patientVolumeData,
  departmentLoads,
  recentActivity,
  criticalAlerts,
} from "@/lib/data/dashboard";

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[var(--accent)]">
            Today&apos;s Overview
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-[var(--text-primary)] ">
            Good morning, Patricia
          </h2>
          <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
            Here&apos;s your hospital overview for today.
          </p>
        </div>
        <div className="rounded-full border border-[var(--border)] bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[var(--text-secondary)] shadow-sm">
          Live Operations
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 animate-stagger">
        {dashboardMetrics.map((metric, idx) => (
          <StatCard key={metric.id} metric={metric} index={idx} />
        ))}
      </div>

      <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart data={patientVolumeData} />
        </div>
        <DepartmentLoadCard departments={departmentLoads} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ActivityFeed activities={recentActivity} />
        <AlertsPanel alerts={criticalAlerts} />
      </div>
    </AppShell>
  );
}
