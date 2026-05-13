"use client";

import React from "react";
import { Bell, Mail, HelpCircle, Search, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { type Role, roleMeta } from "./role-config";

interface DashboardTopbarProps {
  role: Role;
  title?: string;
  onMenuClick?: () => void;
  /** Override the right-side action area entirely */
  actionsSlot?: React.ReactNode;
}

export function DashboardTopbar({
  role,
  title,
  onMenuClick,
  actionsSlot,
}: DashboardTopbarProps) {
  const meta = roleMeta[role];

  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-[var(--admin-topbar-border)] bg-[var(--admin-topbar-bg)] px-4 shadow-[0_18px_60px_rgba(23,40,58,0.06)] backdrop-blur-2xl sm:px-6 lg:px-8">
      <div className="flex flex-1 items-center gap-4">
        <button
          onClick={onMenuClick}
          className="rounded-xl p-2 text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden sm:block">
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[var(--accent)]">
            {meta.portalLabel}
          </p>
          {title && (
            <h1 className="mt-1 text-xl font-black text-[var(--text-primary)]">
              {title}
            </h1>
          )}
        </div>
      </div>

      <div className="mx-4 hidden max-w-md flex-1 md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <Input
            placeholder={role === "pharmacist" ? "Search medications, orders..." : "Search patients, records, departments..."}
            className="h-11 rounded-2xl bg-white/85 pl-10 shadow-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {actionsSlot ?? (
          <>
            <ThemeToggle />

            <div className="flex items-center gap-1 sm:gap-2">
              <button
                className="relative rounded-2xl p-2.5 text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[var(--accent)]" />
              </button>
              <button
                className="hidden rounded-2xl p-2.5 text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:flex"
                aria-label="Messages"
              >
                <Mail className="h-5 w-5" />
              </button>
              <button
                className="hidden rounded-2xl p-2.5 text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:flex"
                aria-label="Help"
              >
                <HelpCircle className="h-5 w-5" />
              </button>
            </div>

            <div className="hidden h-9 w-px bg-[var(--border)] sm:block" />

            <div className="flex items-center gap-3 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] px-2 py-1.5 shadow-sm">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-[var(--accent)]/10 text-xs text-[var(--accent)]">
                  {meta.roleTag.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="hidden md:block">
                <p className="text-sm font-black leading-tight text-[var(--text-primary)]">
                  {role === "patient" ? "Sarah Johnson" : role === "doctor" ? "Dr. Smith" : role === "pharmacist" ? "Dr. Hassan" : "Patricia Moore"}
                </p>
                <p className="text-[11px] font-semibold text-[var(--text-secondary)]">
                  {meta.roleTag}
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
