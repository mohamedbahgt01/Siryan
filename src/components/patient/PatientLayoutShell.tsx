"use client";

import React from "react";
import { PatientSidebar } from "./PatientSidebar";
import { PatientTopbar } from "./PatientTopbar";

interface PatientLayoutShellProps {
  children: React.ReactNode;
  /** Optionally override the topbar with custom content */
  topbar?: React.ReactNode;
  /** Optional extra class on the main content area */
  mainClassName?: string;
}

/**
 * Shell layout for all patient pages.
 * Provides the sidebar (fixed 260px) + topbar + scrollable main area.
 * Exactly matches the reference HTML structure: ml-64 pt-24 px-8 pb-12.
 */
export function PatientLayoutShell({
  children,
  topbar,
  mainClassName,
}: PatientLayoutShellProps) {
  return (
    <div className="bg-m3-background text-m3-on-background min-h-screen relative overflow-x-hidden selection:bg-m3-primary-container selection:text-m3-on-primary-container">
      {/* Decorative Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-m3-primary-fixed opacity-20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full bg-m3-secondary-fixed opacity-30 blur-[150px]" />
      </div>

      {/* Sidebar */}
      <PatientSidebar />

      {/* Main Content */}
      <div className="md:ml-64">
        {/* Topbar */}
        <PatientTopbar>{topbar}</PatientTopbar>

        {/* Page Content */}
        <main className={mainClassName ?? "px-8 pb-12 pt-8 max-w-[1400px]"}>
          {children}
        </main>
      </div>
    </div>
  );
}
