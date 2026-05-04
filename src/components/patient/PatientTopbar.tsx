"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface PatientTopbarProps {
  /** Optional: override the topbar content entirely */
  children?: React.ReactNode;
}

/**
 * Default patient topbar matching the reference screens.
 * Shows Siryan brand, nav links (Patients/Staff/Inventory/Reports),
 * action buttons, and profile avatar.
 */
export function PatientTopbar({ children }: PatientTopbarProps) {
  if (children) {
    return <>{children}</>;
  }

  return (
    <header className="flex justify-between items-center w-full h-16 px-6 bg-white/70 backdrop-blur-lg border-b border-slate-100 shadow-sm text-sm font-medium sticky top-0 z-40">
      {/* Left: Brand & Nav */}
      <div className="flex items-center gap-8">
        <div className="hidden md:flex items-center gap-2">
          <Image src="/images/siryan-icon.svg" alt="Siryan" width={28} height={28} />
          <span className="text-lg font-bold text-teal-600 tracking-tight">Siryan</span>
        </div>
        <nav className="hidden lg:flex items-center gap-6">
          <a
            href="#"
            className="text-slate-600 hover:text-teal-500 transition-colors py-1"
          >
            Patients
          </a>
          <a
            href="#"
            className="text-slate-600 hover:text-teal-500 transition-colors py-1"
          >
            Staff
          </a>
          <a
            href="#"
            className="text-slate-600 hover:text-teal-500 transition-colors py-1"
          >
            Inventory
          </a>
          <a
            href="#"
            className="text-slate-600 hover:text-teal-500 transition-colors py-1"
          >
            Reports
          </a>
        </nav>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        <Link
          href="/patient/appointments/book/hospital"
          className="hidden sm:flex items-center gap-2 px-4 py-2 bg-m3-primary text-white rounded-lg text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] hover:bg-m3-primary-container transition-colors shadow-sm"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          New Appointment
        </Link>
        <div className="flex items-center gap-2 border-l border-slate-200 pl-4 ml-2">
          <button className="p-2 text-teal-600 hover:bg-teal-50 rounded-full transition-colors relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-m3-error rounded-full border border-white" />
          </button>
          <button className="p-2 text-teal-600 hover:bg-teal-50 rounded-full transition-colors">
            <span className="material-symbols-outlined">chat_bubble</span>
          </button>
          <button className="p-1 ml-2 rounded-full border-2 border-teal-100 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="User Profile"
              className="w-8 h-8 object-cover rounded-full"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyGWp01dOvd11zh_wUiizUQBL6oziu246i7YQp0c1PA0cTP48EAC0AFpiVYSlJcEA20YMyrSkm4m_SRYAU7ueO7qr7jjqSw32MnG6i9xM6hRuDwxEKOnsMD6xc48IbsSlhQgl9fMMTtgBg_OOIb0_67nqLIMIYXmlc7IHvexbSNVI8iYjmJ-a8-WDt7aY3oTN3jF1zXiUXKDIiazXPQQlLEImjf3wGplRRmzSYqW0hc23HfwNI2ueDPOgK04WtjoMWouB_pQREPCt0"
            />
          </button>
        </div>
      </div>
    </header>
  );
}
