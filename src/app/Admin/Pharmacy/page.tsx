"use client";

import React from "react";
import { AppShell } from "@/components/layout/app-shell";
import { PharmacyOperationsContent } from "./components/PharmacyOperationsContent";

export default function PharmacyAdminPanel() {
  return (
    <AppShell title="Pharmacy Operations">
      <PharmacyOperationsContent />
    </AppShell>
  );
}
