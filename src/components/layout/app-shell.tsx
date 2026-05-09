"use client";

import React from "react";
import { DashboardLayout } from "@/components/layouts/dashboard-layout";

interface AppShellProps {
  children: React.ReactNode;
  title?: string;
}

export function AppShell({ children, title }: AppShellProps) {
  return (
    <DashboardLayout role="admin" title={title}>
      {children}
    </DashboardLayout>
  );
}
