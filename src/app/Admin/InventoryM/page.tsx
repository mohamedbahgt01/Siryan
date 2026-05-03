"use client";

import React from "react";
import { AppShell } from "@/components/layout/app-shell";
import { InventoryOverviewContent } from "./components/InventoryOverviewContent";

export default function InventoryDashboardPage() {
  return (
    <AppShell title="Inventory">
      <InventoryOverviewContent />
    </AppShell>
  );
}
