"use client";

import React from "react";
import { Bell, Mail, HelpCircle, Search, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface TopbarProps {
  title?: string;
  onMenuClick?: () => void;
}

export function Topbar({ title, onMenuClick }: TopbarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-[#E8E2D8]/80 bg-[#FFFDF7]/85 px-4 shadow-[0_18px_60px_rgba(23,40,58,0.06)] backdrop-blur-2xl sm:px-6 lg:px-8 dark:border-white/10 dark:bg-[#0B1220]/85">
      <div className="flex flex-1 items-center gap-4">
        <button
          onClick={onMenuClick}
          className="rounded-xl p-2 text-[#64748B] hover:bg-white hover:text-[#17283A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4145A] lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        {title && (
          <div className="hidden sm:block">
            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#D4145A]">
              Admin Console
            </p>
            <h1 className="mt-1 text-xl font-black text-[#17283A] dark:text-white">
              {title}
            </h1>
          </div>
        )}
      </div>

      <div className="mx-4 hidden max-w-md flex-1 md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <Input
            placeholder="Search patients, records, departments..."
            className="h-11 rounded-2xl bg-white/85 pl-10 shadow-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            className="relative rounded-2xl p-2.5 text-[#64748B] transition-colors hover:bg-white hover:text-[#17283A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4145A]"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#D4145A]" />
          </button>
          <button
            className="hidden rounded-2xl p-2.5 text-[#64748B] transition-colors hover:bg-white hover:text-[#17283A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4145A] sm:flex"
            aria-label="Messages"
          >
            <Mail className="h-5 w-5" />
          </button>
          <button
            className="hidden rounded-2xl p-2.5 text-[#64748B] transition-colors hover:bg-white hover:text-[#17283A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4145A] sm:flex"
            aria-label="Help"
          >
            <HelpCircle className="h-5 w-5" />
          </button>
        </div>

        <div className="hidden h-9 w-px bg-[#E8E2D8] sm:block" />

        <div className="flex items-center gap-3 rounded-2xl border border-[#E8E2D8] bg-white/75 px-2 py-1.5 shadow-sm">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-[#D4145A]/10 text-xs text-[#D4145A]">
              PA
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:block">
            <p className="text-sm font-black leading-tight text-[#17283A]">
              Patricia Moore
            </p>
            <p className="text-[11px] font-semibold text-[#64748B]">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
