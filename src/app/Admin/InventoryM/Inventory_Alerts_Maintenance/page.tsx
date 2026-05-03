"use client";

import React from "react";
import { AppShell } from "@/components/layout/app-shell";
import { InventoryAlertsMaintenanceContent } from "./components/InventoryAlertsMaintenanceContent";

export default function InventoryAlertsMaintenancePage() {
  return (
    <AppShell title="Alerts & Maintenance">
      <InventoryAlertsMaintenanceContent />
    </AppShell>
  );
}
