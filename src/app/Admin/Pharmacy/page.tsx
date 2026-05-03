"use client";

import React from "react";
import { AppShell } from "@/components/layout/app-shell";
import { PharmacyOperationsContent } from "./components/PharmacyOperationsContent";

export default function PharmacyAdminPanel() {
  return (
    <AppShell title="Pharmacy Operations">
      <div className="bg-[#fcfcfc] min-h-[calc(100vh-80px)] -m-4 sm:-m-6 lg:-m-8 p-6 sm:p-8 lg:p-10 font-sans">
        <PharmacyOperationsContent />
      </div>
    </AppShell>
  );
}
