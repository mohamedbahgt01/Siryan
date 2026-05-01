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
      {/* Welcome */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-brand-text">Good Morning, Patricia 👋</h2>
        <p className="text-sm text-brand-muted mt-1">Here&apos;s your hospital overview for today</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 animate-stagger">
        {dashboardMetrics.map((metric, idx) => (
          <StatCard key={metric.id} metric={metric} index={idx} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <RevenueChart data={patientVolumeData} />
        </div>
        <DepartmentLoadCard departments={departmentLoads} />
      </div>

      {/* Activity + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActivityFeed activities={recentActivity} />
        <AlertsPanel alerts={criticalAlerts} />
      </div>
    </AppShell>
  );
}
