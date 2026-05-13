"use client";

import React from "react";
import { DashboardLayout } from "@/components/layouts/dashboard-layout";
import { PharmacistProvider } from "../context";

export default function PharmacistPortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <PharmacistProvider>
      <DashboardLayout role="pharmacist" title="">
        {children}
      </DashboardLayout>
    </PharmacistProvider>
  );
}
