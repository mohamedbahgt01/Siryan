"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { PATIENT_NAV_ITEMS } from "@/lib/patient-data";

export function PatientSidebar() {
  const pathname = usePathname();

  return (
    <nav className="fixed left-0 top-0 h-full z-50 flex-col h-screen w-64 border-r border-white/20 bg-white/60 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,64,64,0.05)] antialiased hidden md:flex">
      {/* Header */}
      <div className="p-6 flex items-center gap-3 border-b border-white/20">
        <Image
          src="/images/siryan-icon.svg"
          alt="Siryan"
          width={36}
          height={36}
          className="shrink-0"
        />
        <h1 className="text-xl font-extrabold tracking-tight text-teal-700">
          Siryan
        </h1>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-6 flex flex-col gap-2 px-3">
        {PATIENT_NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg border-l-4 transition-all duration-300",
                isActive
                  ? "border-teal-600 bg-teal-50/50 text-teal-700 font-semibold scale-[0.98]"
                  : "border-transparent text-slate-500 hover:text-teal-600 hover:bg-white/40"
              )}
            >
              <span
                className={cn(
                  "material-symbols-outlined",
                  isActive && "fill-icon"
                )}
                style={
                  isActive
                    ? { fontVariationSettings: "'FILL' 1" }
                    : undefined
                }
              >
                {item.icon}
              </span>
              <span className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600]">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-white/20 flex flex-col gap-4">
        <button className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-m3-error text-white text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] shadow-sm hover:opacity-90 transition-opacity">
          <span className="material-symbols-outlined text-[20px]">
            emergency
          </span>
          Emergency Call
        </button>
        <div className="flex flex-col gap-2">
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-2 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-white/40 transition-all duration-300"
          >
            <span className="material-symbols-outlined text-[20px]">help</span>
            <span className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600]">
              Help Center
            </span>
          </a>
          <Link
            href="/login"
            className="flex items-center gap-3 px-4 py-2 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-white/40 transition-all duration-300"
          >
            <span className="material-symbols-outlined text-[20px]">
              logout
            </span>
            <span className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600]">
              Logout
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
