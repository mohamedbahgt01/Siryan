import {
  LayoutDashboard,
  CalendarDays,
  Stethoscope,
  Users,
  Pill,
  Package,
  ClipboardList,
  RefreshCw,
  BarChart3,
} from "lucide-react";
import { MdInventory } from "react-icons/md";
import type { ComponentType } from "react";

export type Role = "admin" | "patient" | "doctor" | "pharmacist";

export interface NavItem {
  label: string;
  href: string;
  /** Material Symbols icon name (patient/doctor) */
  iconName?: string;
  /** Lucide icon component (admin) */
  iconComponent?: ComponentType<{ className?: string }>;
  /** Optional footer-only item (settings, logout) */
  isFooter?: boolean;
}

export interface RoleMeta {
  /** Short uppercase label shown below the logo */
  portalLabel: string;
  /** Tag shown in topbar breadcrumb */
  roleTag: string;
  /** Tailwind text color class for the portal label */
  labelColor: string;
}

export const roleMeta: Record<Role, RoleMeta> = {
  admin: {
    portalLabel: "ADMIN CONSOLE",
    roleTag: "Admin",
    labelColor: "text-[var(--accent)]/80",
  },
  patient: {
    portalLabel: "PATIENT PORTAL",
    roleTag: "Patient",
    labelColor: "text-[var(--accent)]/80",
  },
  doctor: {
    portalLabel: "DOCTOR DASHBOARD",
    roleTag: "Doctor",
    labelColor: "text-[var(--accent)]/80",
  },
  pharmacist: {
    portalLabel: "PHARMACY PORTAL",
    roleTag: "Pharmacist",
    labelColor: "text-[var(--accent)]/80",
  },
};

export const roleNavigation: Record<Role, NavItem[]> = {
  admin: [
    { label: "Dashboard", href: "/Admin/Dashboard", iconComponent: LayoutDashboard },
    { label: "Appointments", href: "/Admin/Appointment", iconComponent: CalendarDays },
    { label: "Doctors", href: "/Admin/Doctor", iconComponent: Stethoscope },
    { label: "Users", href: "/Admin/User", iconComponent: Users },
    { label: "Pharmacy", href: "/Admin/Pharmacy", iconComponent: Pill },
    { label: "Inventory", href: "/Admin/InventoryM", iconComponent: MdInventory },
  ],
  patient: [
    { label: "Dashboard", href: "/patient/dashboard", iconName: "dashboard" },
    { label: "Appointments", href: "/patient/appointments", iconName: "calendar_today" },
    { label: "Medical Records", href: "/patient/medical-records", iconName: "history_edu" },
    { label: "Health Analytics", href: "/patient/health-analytics", iconName: "query_stats" },
    { label: "AI Assistant", href: "/patient/ai-assistant", iconName: "smart_toy" },
    { label: "Pharmacy", href: "/patient/Pharmacy_Storefront", iconName: "local_pharmacy" },
    { label: "Settings", href: "/patient/settings", iconName: "settings", isFooter: true },
  ],
  doctor: [
    { label: "Dashboard", href: "/doctor_dashboard_detailed", iconName: "dashboard" },
  ],
  pharmacist: [
    { label: "Dashboard", href: "/pharmacist/dashboard", iconComponent: LayoutDashboard },
    { label: "Manage Products", href: "/pharmacist/products", iconComponent: Pill },
    { label: "Update Stock", href: "/pharmacist/stock", iconComponent: Package },
    { label: "Process Orders", href: "/pharmacist/orders", iconComponent: ClipboardList },
    { label: "Order Status", href: "/pharmacist/order-status", iconComponent: RefreshCw },
    { label: "Reports", href: "/pharmacist/reports", iconComponent: BarChart3 },
    { label: "Settings", href: "/pharmacist/settings", isFooter: true },
  ],
};
