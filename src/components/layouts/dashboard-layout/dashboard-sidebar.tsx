"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { AlertTriangle, LogOut, Settings, X, ChevronLeft } from "lucide-react";
import {
  type Role,
  type NavItem,
  roleMeta,
  roleNavigation,
} from "./role-config";

interface DashboardSidebarProps {
  role: Role;
  collapsed?: boolean;
  onToggle?: () => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  disableTransition?: boolean;
}

function NavIcon({
  item,
  isActive,
  isCollapsed,
}: {
  item: NavItem;
  isActive: boolean;
  isCollapsed: boolean;
}) {
  const iconClass = cn(
    "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors",
    isActive
      ? isCollapsed
        ? "bg-[var(--accent)] text-white shadow-md"
        : "bg-[var(--accent)]/10 text-[var(--accent)]"
      : "bg-white/[0.06] text-slate-400 group-hover:bg-white/10 group-hover:text-white"
  );

  if (item.iconComponent) {
    const Icon = item.iconComponent;
    return (
      <span className={iconClass}>
        <Icon className="h-4 w-4 shrink-0" />
      </span>
    );
  }

  if (item.iconName) {
    return (
      <span className={iconClass}>
        <span
          className="material-symbols-outlined"
          style={{
            fontSize: "18px",
            fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0",
          }}
        >
          {item.iconName}
        </span>
      </span>
    );
  }

  return null;
}

function SidebarContent({
  role,
  isCollapsed,
  onMobileClose,
}: {
  role: Role;
  isCollapsed: boolean;
  onMobileClose?: () => void;
}) {
  const pathname = usePathname();
  const meta = roleMeta[role];
  const navItems = roleNavigation[role].filter((item) => !item.isFooter);
  const footerNavItems = roleNavigation[role].filter((item) => item.isFooter);

  const isRouteActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const settingsHref =
    role === "admin" ? "/Admin/Settings" : footerNavItems[0]?.href ?? "#";

  return (
    <div className="relative flex h-full flex-col overflow-hidden">
      {/* Background gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_8%,rgba(212,20,90,0.24),transparent_28%),radial-gradient(circle_at_82%_26%,rgba(99,66,212,0.12),transparent_32%),linear-gradient(180deg,#17283A_0%,#101F30_100%)]" />

      {/* Logo */}
      <div className={cn("relative z-10 p-4", isCollapsed && "px-4")}>
        <div
          className={cn(
            "flex items-center justify-center rounded-3xl border border-white/10 bg-white/[0.06] p-3 shadow-[0_20px_50px_rgba(7,17,31,0.20)]",
            isCollapsed && "rounded-2xl p-2.5"
          )}
        >
          {isCollapsed ? (
            <Link href="/">
              <Image
                src="/images/siryan-icon.svg"
                alt="Siryan"
                width={30}
                height={30}
                priority
              />
            </Link>
          ) : (
            <Link
              href="/"
              className="flex w-full items-center gap-3 text-2xl font-black tracking-tight text-white"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-white/20">
                <Image
                  src="/images/siryan-icon.svg"
                  alt="Siryan"
                  width={28}
                  height={28}
                  priority
                />
              </span>
              <span className="min-w-0">
                Siryan
                <span
                  className={cn(
                    "block text-[10px] font-black uppercase tracking-[0.22em]",
                    meta.labelColor
                  )}
                >
                  {role === "admin"
                    ? "Admin"
                    : role === "patient"
                    ? "Patient"
                    : role === "pharmacist"
                    ? "Pharmacist"
                    : "Doctor"}
                </span>
              </span>
            </Link>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav
        className={cn(
          "relative z-10 flex flex-1 flex-col gap-2 overflow-y-auto px-3 pb-5 pt-2",
          isCollapsed && "px-2"
        )}
      >
        <span
          className={cn(
            "mb-1 px-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400",
            isCollapsed && "sr-only"
          )}
        >
          Main Menu
        </span>

        {navItems.map((item) => {
          const isActive = isRouteActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onMobileClose}
              aria-label={isCollapsed ? item.label : undefined}
              title={isCollapsed ? item.label : undefined}
              className={cn(
                "group relative flex min-h-12 items-center gap-3 overflow-hidden rounded-2xl border border-transparent px-3 py-3 text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                isCollapsed && "justify-center px-2",
                isActive
                  ? isCollapsed
                    ? "bg-white/[0.06] text-white shadow-none"
                    : "border-white/50 bg-white text-[#17283A] shadow-[0_18px_42px_rgba(7,17,31,0.24)]"
                  : "text-slate-300 hover:border-white/10 hover:bg-white/[0.07] hover:text-white"
              )}
            >
              {isActive && !isCollapsed && (
                <>
                  <div className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-[var(--accent)]" />
                  <div className="absolute right-3 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full bg-[var(--accent)]/10" />
                </>
              )}
              <NavIcon item={item} isActive={isActive} isCollapsed={isCollapsed} />
              {!isCollapsed && (
                <span className="relative z-10 truncate">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer actions */}
      <div
        className={cn(
          "relative z-10 m-3 mt-0 flex flex-col gap-2 rounded-3xl border border-white/10 bg-white/[0.04] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
          isCollapsed && "px-2"
        )}
      >
        {/* Emergency */}
        <button
          className={cn(
            "flex min-h-11 w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300",
            "bg-[var(--accent)]/15 text-rose-100 hover:bg-[var(--accent)]/25",
            isCollapsed && "justify-center px-2"
          )}
          aria-label="Emergency"
          title={isCollapsed ? "Emergency" : undefined}
        >
          <AlertTriangle className="h-4 w-4 shrink-0" />
          {!isCollapsed && (
            <span className="text-xs font-semibold">Emergency</span>
          )}
        </button>

        {/* Settings */}
        <Link
          href={settingsHref}
          onClick={onMobileClose}
          aria-label={isCollapsed ? "Settings" : undefined}
          title={isCollapsed ? "Settings" : undefined}
          className={cn(
            "flex min-h-11 w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
            isRouteActive(settingsHref)
              ? "bg-white text-[#17283A]"
              : "text-slate-300 hover:bg-white/[0.07] hover:text-white",
            isCollapsed && "justify-center px-2"
          )}
        >
          <Settings className="h-4 w-4 shrink-0" />
          {!isCollapsed && <span>Settings</span>}
        </Link>

        {/* Logout */}
        <Link
          href="/login"
          className={cn(
            "flex min-h-11 w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm font-bold text-slate-300 transition-colors hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
            isCollapsed && "justify-center px-2"
          )}
          aria-label="Logout"
          title={isCollapsed ? "Logout" : undefined}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!isCollapsed && <span>Logout</span>}
        </Link>
      </div>
    </div>
  );
}

export function DashboardSidebar({
  role,
  collapsed = false,
  onToggle,
  mobileOpen,
  onMobileClose,
  disableTransition = false,
}: DashboardSidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#07111F]/60 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 border-r border-white/10 bg-[var(--admin-sidebar-bg)] shadow-[0_30px_100px_rgba(7,17,31,0.35)] lg:hidden",
          !disableTransition && "transition-transform duration-300",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <button
          onClick={onMobileClose}
          className="absolute right-4 top-4 rounded-xl p-2 text-slate-300 hover:bg-white/10 hover:text-white"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
        <SidebarContent role={role} isCollapsed={false} onMobileClose={onMobileClose} />
      </aside>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          "z-30 hidden border-r border-white/10 bg-[var(--admin-sidebar-bg)] shadow-[0_30px_100px_rgba(7,17,31,0.18)] lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:flex-col",
          !disableTransition && "transition-all duration-300",
          collapsed ? "lg:w-[72px]" : "lg:w-64"
        )}
      >
        {onToggle && (
          <button
            onClick={onToggle}
            className="absolute -right-3 top-8 z-20 hidden h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-md transition-colors hover:bg-[var(--surface-raised)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] lg:flex"
            aria-label="Toggle sidebar"
          >
            <ChevronLeft
              className={cn(
                "h-3.5 w-3.5 text-[#64748B] transition-transform",
                collapsed && "rotate-180"
              )}
            />
          </button>
        )}
        <SidebarContent role={role} isCollapsed={collapsed} onMobileClose={onMobileClose} />
      </aside>
    </>
  );
}
