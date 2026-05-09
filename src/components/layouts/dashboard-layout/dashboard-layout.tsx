"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { DashboardSidebar } from "./dashboard-sidebar";
import { DashboardTopbar } from "./dashboard-topbar";
import { type Role } from "./role-config";

interface DashboardLayoutProps {
  role: Role;
  children: React.ReactNode;
  title?: string;
  /** Override the topbar entirely (e.g. for pages with custom topbars) */
  topbarOverride?: React.ReactNode;
  /** Extra classes on the main content element */
  mainClassName?: string;
}

export function DashboardLayout({
  role,
  children,
  title,
  topbarOverride,
  mainClassName,
}: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("siryan_sidebar_collapsed") === "true";
    }
    return false;
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleCollapsed = () => {
    const next = !collapsed;
    setCollapsed(next);
    localStorage.setItem("siryan_sidebar_collapsed", String(next));
  };

  return (
    <div
      className="min-h-screen bg-[var(--surface)] text-[var(--text-primary)]"
    >
      {/* Decorative radial glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/3 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,20,90,0.10),rgba(99,66,212,0.06)_42%,transparent_70%)] blur-3xl" />
      </div>

      <DashboardSidebar
        role={role}
        collapsed={collapsed}
        onToggle={toggleCollapsed}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        disableTransition={!mounted}
      />

      <div
        className={cn(
          mounted && "transition-all duration-300",
          collapsed ? "lg:ml-[72px]" : "lg:ml-64"
        )}
      >
        {topbarOverride ?? (
          <DashboardTopbar
            role={role}
            title={title}
            onMenuClick={() => setMobileOpen(true)}
          />
        )}
        <main className={cn("relative z-10", mainClassName ?? "p-4 sm:p-6 lg:p-8")}>
          {children}
        </main>
      </div>
    </div>
  );
}
