"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  CalendarDays,
  Stethoscope,
  Users,
  Pill,
  Settings,
  LogOut,
  AlertTriangle,
  Heart,
  Menu,
  X,
  ChevronLeft,
} from "lucide-react";
import { MdInventory } from "react-icons/md";
import logo from "@/assets/Heart.svg";

const navItems = [
  {
    label: "Dashboard",
    href: "/Admin/Dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Appointments",
    href: "/Admin/Appointment",
    icon: CalendarDays,
  },
  { label: "Doctors", href: "/Admin/Doctor", icon: Stethoscope },
  { label: "Users", href: "/Admin/User", icon: Users },
  { label: "Pharmacy", href: "/Admin/Pharmacy", icon: Pill },
  { label: "Inventory", href: "/Admin/InventoryM", icon: MdInventory },
];

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function Sidebar({
  collapsed = false,
  onToggle,
  mobileOpen,
  onMobileClose,
}: SidebarProps) {
  const pathname = usePathname();

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div
        className={cn(
          "p-6 border-b border-brand-outline/20",
          collapsed && "px-4",
        )}
      >
        <div className="flex items-center justify-center">
          {collapsed ? (
            <Link href="/">
              <Image
                src="/images/siryan-icon.svg"
                alt="Siryan"
                width={28}
                height={28}
              />
            </Link>
          ) : (
            <Link
              href="/"
              className="text-2xl font-bold text-brand-primary tracking-tight flex items-center gap-2.5"
            >
              <Image
                src="/images/siryan-icon.svg"
                alt="Siryan"
                width={30}
                height={30}
                className="shrink-0"
                priority
              />
              Siryan
            </Link>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav
        className={cn(
          "flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-1",
          collapsed && "px-2",
        )}
      >
        <span
          className={cn(
            "text-[10px] font-semibold text-brand-muted/70 uppercase tracking-wider px-3 mb-2",
            collapsed && "sr-only",
          )}
        >
          Main Menu
        </span>
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onMobileClose}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative",
                collapsed && "justify-center px-2",
                isActive
                  ? "bg-brand-primary text-white shadow-sm shadow-brand-primary/20"
                  : "text-brand-muted hover:bg-brand-primary/5 hover:text-brand-primary",
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-full -ml-3" />
              )}
              <item.icon
                className={cn(
                  "h-5 w-5 shrink-0",
                  isActive
                    ? "text-white"
                    : "text-brand-muted group-hover:text-brand-primary",
                )}
              />
              {!collapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div
        className={cn(
          "p-3 border-t border-brand-outline/20 flex flex-col gap-1",
          collapsed && "px-2",
        )}
      >
        <button
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors w-full text-left",
            "bg-brand-error-container/60 text-brand-error hover:bg-brand-error-container",
            collapsed && "justify-center px-2",
          )}
        >
          <AlertTriangle className="h-4 w-4 shrink-0" />
          {!collapsed && (
            <span className="text-xs font-semibold">Emergency</span>
          )}
        </button>
        <button
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-xl text-brand-muted hover:bg-brand-surface transition-colors w-full text-left text-sm",
            collapsed && "justify-center px-2",
          )}
        >
          <Settings className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Settings</span>}
        </button>
        <button
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-xl text-brand-muted hover:bg-brand-surface transition-colors w-full text-left text-sm",
            collapsed && "justify-center px-2",
          )}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 glass-sidebar transition-transform duration-300 lg:hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <button
          onClick={onMobileClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-brand-surface text-brand-muted"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
        {sidebarContent}
      </aside>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 glass-sidebar transition-all duration-300 z-30",
          collapsed ? "lg:w-[72px]" : "lg:w-64",
        )}
      >
        {onToggle && (
          <button
            onClick={onToggle}
            className="absolute -right-3 top-8 bg-white shadow-md border border-brand-outline/30 rounded-full p-1 hover:bg-brand-surface z-10 hidden lg:flex"
            aria-label="Toggle sidebar"
          >
            <ChevronLeft
              className={cn(
                "h-3.5 w-3.5 text-brand-muted transition-transform",
                collapsed && "rotate-180",
              )}
            />
          </button>
        )}
        {sidebarContent}
      </aside>
    </>
  );
}
