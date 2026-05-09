"use client";

import React, { useMemo, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import {
  Bell,
  Building2,
  CheckCircle2,
  Lock,
  MonitorCog,
  Palette,
  RotateCcw,
  Save,
  ShieldCheck,
  User,
  Upload,
} from "lucide-react";
import { cn } from "@/lib/utils";

type SettingsTab =
  | "profile"
  | "organization"
  | "appearance"
  | "notifications"
  | "security"
  | "system";

interface AdminSettings {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  organizationName: string;
  address: string;
  contactEmail: string;
  supportNumber: string;
  timeZone: string;
  language: string;
  themeMode: "Light" | "Dark" | "System";
  accent: "Rose" | "Cyan" | "Navy";
  compactMode: boolean;
  emailNotifications: boolean;
  inAppNotifications: boolean;
  lowStockAlerts: boolean;
  staffManagementAlerts: boolean;
  maintenanceAlerts: boolean;
  securityAlerts: boolean;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
  twoFactorEnabled: boolean;
  defaultDashboard: string;
  dateFormat: string;
  timeFormat: string;
  itemsPerPage: string;
  autoRefresh: boolean;
}

const defaultSettings: AdminSettings = {
  fullName: "Patricia Moore",
  email: "patricia.moore@siryan.health",
  phone: "+1 (555) 102-4500",
  role: "Administrator",
  department: "Hospital Operations",
  organizationName: "Siryan General Hospital",
  address: "1200 Care Avenue, Boston, MA",
  contactEmail: "operations@siryan.health",
  supportNumber: "+1 (555) 900-1122",
  timeZone: "UTC-05:00 Eastern Time",
  language: "English",
  themeMode: "System",
  accent: "Rose",
  compactMode: false,
  emailNotifications: true,
  inAppNotifications: true,
  lowStockAlerts: true,
  staffManagementAlerts: true,
  maintenanceAlerts: true,
  securityAlerts: true,
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
  twoFactorEnabled: false,
  defaultDashboard: "Dashboard",
  dateFormat: "MMM DD, YYYY",
  timeFormat: "12-hour",
  itemsPerPage: "25",
  autoRefresh: true,
};

const tabs: Array<{ id: SettingsTab; label: string; icon: React.ElementType }> = [
  { id: "profile", label: "Profile", icon: User },
  { id: "organization", label: "Organization", icon: Building2 },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Lock },
  { id: "system", label: "System", icon: MonitorCog },
];

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");
  const [settings, setSettings] = useState<AdminSettings>(defaultSettings);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const hasPasswordDraft = useMemo(
    () =>
      Boolean(
        settings.currentPassword ||
          settings.newPassword ||
          settings.confirmPassword,
      ),
    [settings.currentPassword, settings.newPassword, settings.confirmPassword],
  );

  function updateSetting<K extends keyof AdminSettings>(
    key: K,
    value: AdminSettings[K],
  ) {
    setSettings((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
    setFeedback(null);
  }

  function validateSettings() {
    const nextErrors: Record<string, string> = {};

    if (!settings.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!settings.email.includes("@")) nextErrors.email = "Enter a valid email.";
    if (!settings.organizationName.trim()) {
      nextErrors.organizationName = "Organization name is required.";
    }
    if (!settings.contactEmail.includes("@")) {
      nextErrors.contactEmail = "Enter a valid contact email.";
    }
    if (hasPasswordDraft) {
      if (!settings.currentPassword) {
        nextErrors.currentPassword = "Current password is required.";
      }
      if (settings.newPassword.length < 8) {
        nextErrors.newPassword = "New password must be at least 8 characters.";
      }
      if (settings.newPassword !== settings.confirmPassword) {
        nextErrors.confirmPassword = "Passwords must match.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSave() {
    if (!validateSettings()) {
      setFeedback("Please review the highlighted settings.");
      return;
    }

    setIsSaving(true);
    setFeedback(null);
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    setIsSaving(false);
    setFeedback("Settings saved successfully.");
  }

  function handleReset() {
    setSettings(defaultSettings);
    setErrors({});
    setFeedback("Settings reset to defaults.");
  }

  return (
    <AppShell title="Settings">
      <div className="mx-auto max-w-[1400px] space-y-6 pb-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[var(--accent)]">
              Admin Preferences
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-[var(--text-primary)] ">
              Settings
            </h1>
            <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
              Manage profile, organization, security, and system preferences.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-black text-[var(--text-primary)] shadow-sm transition-colors hover:bg-[var(--surface-raised)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <RotateCcw className="h-4 w-4" />
              Reset to Defaults
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-2 text-sm font-black text-white shadow-[0_16px_36px_rgba(212,20,90,0.25)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {isSaving ? "Saving..." : "Save Settings"}
            </button>
          </div>
        </div>

        {feedback && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-2xl border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-4 py-3 text-sm font-bold text-[var(--accent)]"
          >
            <CheckCircle2 className="h-4 w-4" />
            {feedback}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[0_18px_50px_rgba(23,40,58,0.07)]">
            <nav className="space-y-1" aria-label="Settings sections">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                      isActive
                        ? "bg-[var(--accent)] text-white shadow-[0_12px_28px_rgba(212,20,90,0.18)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)]",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          <section className="space-y-6">
            {activeTab === "profile" && (
              <SettingsCard
                icon={User}
                title="Profile Settings"
                description="Your visible administrator identity."
              >
                <div className="flex flex-col gap-5 md:flex-row">
                  <div className="flex w-full flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface-raised)] p-6 md:max-w-[220px]">
                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[var(--accent)]/10 text-2xl font-black text-[var(--accent)]">
                      PM
                    </div>
                    <button className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-black text-[var(--text-primary)] hover:bg-[var(--surface-raised)]">
                      <Upload className="h-4 w-4" />
                      Upload Photo
                    </button>
                  </div>
                  <div className="grid flex-1 gap-4 md:grid-cols-2">
                    <Field label="Full Name" value={settings.fullName} error={errors.fullName} onChange={(value) => updateSetting("fullName", value)} />
                    <Field label="Email" type="email" value={settings.email} error={errors.email} onChange={(value) => updateSetting("email", value)} />
                    <Field label="Phone" value={settings.phone} onChange={(value) => updateSetting("phone", value)} />
                    <Field label="Role" value={settings.role} onChange={(value) => updateSetting("role", value)} />
                    <Field label="Department" value={settings.department} onChange={(value) => updateSetting("department", value)} className="md:col-span-2" />
                  </div>
                </div>
              </SettingsCard>
            )}

            {activeTab === "organization" && (
              <SettingsCard icon={Building2} title="Organization Settings" description="Hospital identity and contact defaults.">
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Organization / Hospital Name" value={settings.organizationName} error={errors.organizationName} onChange={(value) => updateSetting("organizationName", value)} />
                  <Field label="Contact Email" type="email" value={settings.contactEmail} error={errors.contactEmail} onChange={(value) => updateSetting("contactEmail", value)} />
                  <Field label="Support Number" value={settings.supportNumber} onChange={(value) => updateSetting("supportNumber", value)} />
                  <SelectField label="Time Zone" value={settings.timeZone} options={["UTC-05:00 Eastern Time", "UTC+00:00 Greenwich Mean Time", "UTC+02:00 Eastern European Time", "UTC+03:00 Arabia Standard Time"]} onChange={(value) => updateSetting("timeZone", value)} />
                  <Field label="Address" value={settings.address} onChange={(value) => updateSetting("address", value)} className="md:col-span-2" />
                  <SelectField label="Language" value={settings.language} options={["English", "Arabic", "French", "Spanish"]} onChange={(value) => updateSetting("language", value)} />
                </div>
              </SettingsCard>
            )}

            {activeTab === "appearance" && (
              <SettingsCard icon={Palette} title="Appearance Settings" description="Adjust console density and theme preferences.">
                <div className="grid gap-4 md:grid-cols-2">
                  <SegmentedField label="Theme Mode" value={settings.themeMode} options={["Light", "Dark", "System"]} onChange={(value) => updateSetting("themeMode", value as AdminSettings["themeMode"])} />
                  <SegmentedField label="Accent Preference" value={settings.accent} options={["Rose", "Cyan", "Navy"]} onChange={(value) => updateSetting("accent", value as AdminSettings["accent"])} />
                  <ToggleField label="Compact Mode" description="Reduce vertical spacing in tables and cards." checked={settings.compactMode} onChange={(checked) => updateSetting("compactMode", checked)} />
                </div>
              </SettingsCard>
            )}

            {activeTab === "notifications" && (
              <SettingsCard icon={Bell} title="Notification Settings" description="Control operational alerts and delivery channels.">
                <div className="grid gap-3 md:grid-cols-2">
                  <ToggleField label="Email Notifications" checked={settings.emailNotifications} onChange={(checked) => updateSetting("emailNotifications", checked)} />
                  <ToggleField label="In-app Notifications" checked={settings.inAppNotifications} onChange={(checked) => updateSetting("inAppNotifications", checked)} />
                  <ToggleField label="Low Stock Alerts" checked={settings.lowStockAlerts} onChange={(checked) => updateSetting("lowStockAlerts", checked)} />
                  <ToggleField label="Staff Management Alerts" checked={settings.staffManagementAlerts} onChange={(checked) => updateSetting("staffManagementAlerts", checked)} />
                  <ToggleField label="Maintenance Alerts" checked={settings.maintenanceAlerts} onChange={(checked) => updateSetting("maintenanceAlerts", checked)} />
                  <ToggleField label="Security Alerts" checked={settings.securityAlerts} onChange={(checked) => updateSetting("securityAlerts", checked)} />
                </div>
              </SettingsCard>
            )}

            {activeTab === "security" && (
              <SettingsCard icon={Lock} title="Security Settings" description="Password changes and access protection.">
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Current Password" type="password" value={settings.currentPassword} error={errors.currentPassword} onChange={(value) => updateSetting("currentPassword", value)} />
                  <Field label="New Password" type="password" value={settings.newPassword} error={errors.newPassword} onChange={(value) => updateSetting("newPassword", value)} />
                  <Field label="Confirm New Password" type="password" value={settings.confirmPassword} error={errors.confirmPassword} onChange={(value) => updateSetting("confirmPassword", value)} />
                  <ToggleField label="Two-factor Authentication" description="Frontend simulated until connected to backend auth." checked={settings.twoFactorEnabled} onChange={(checked) => updateSetting("twoFactorEnabled", checked)} />
                  <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface-raised)] p-5 md:col-span-2">
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="h-5 w-5 text-[var(--accent)]" />
                      <div>
                        <h3 className="text-sm font-black text-[var(--text-primary)]">Session Management</h3>
                        <p className="mt-1 text-sm text-[var(--text-secondary)]">Active sessions and device revocation will appear here when backend auth is connected.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </SettingsCard>
            )}

            {activeTab === "system" && (
              <SettingsCard icon={MonitorCog} title="System Preferences" description="Defaults for admin workflows and dashboard behavior.">
                <div className="grid gap-4 md:grid-cols-2">
                  <SelectField label="Default Dashboard Page" value={settings.defaultDashboard} options={["Dashboard", "Appointments", "Inventory", "Pharmacy"]} onChange={(value) => updateSetting("defaultDashboard", value)} />
                  <SelectField label="Date Format" value={settings.dateFormat} options={["MMM DD, YYYY", "DD/MM/YYYY", "YYYY-MM-DD"]} onChange={(value) => updateSetting("dateFormat", value)} />
                  <SelectField label="Time Format" value={settings.timeFormat} options={["12-hour", "24-hour"]} onChange={(value) => updateSetting("timeFormat", value)} />
                  <SelectField label="Items Per Page" value={settings.itemsPerPage} options={["10", "25", "50", "100"]} onChange={(value) => updateSetting("itemsPerPage", value)} />
                  <ToggleField label="Auto-refresh" description="Refresh operational data panels automatically." checked={settings.autoRefresh} onChange={(checked) => updateSetting("autoRefresh", checked)} />
                </div>
              </SettingsCard>
            )}
          </section>
        </div>
      </div>
    </AppShell>
  );
}

function SettingsCard({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_18px_50px_rgba(23,40,58,0.07)]">
      <div className="mb-6 flex items-start gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-xl font-black text-[var(--text-primary)]">{title}</h2>
          <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  error,
  className,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  error?: string;
  className?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-black text-[var(--text-primary)]">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        className={cn(
          "h-11 w-full rounded-2xl border bg-[var(--surface)] px-3 text-sm font-medium text-[var(--text-primary)] outline-none transition-all placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/10",
          error ? "border-[var(--accent)]" : "border-[var(--border)]",
        )}
      />
      {error && <p className="mt-1 text-xs font-bold text-[var(--accent)]">{error}</p>}
    </div>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-black text-[var(--text-primary)]">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--text-primary)] outline-none transition-all focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/10"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function SegmentedField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-sm font-black text-[var(--text-primary)]">{label}</p>
      <div className="grid grid-cols-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-1">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={cn(
              "rounded-xl px-3 py-2 text-sm font-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
              value === option
                ? "bg-[var(--surface)] text-[var(--accent)] shadow-sm"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function ToggleField({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface-raised)] p-4">
      <div>
        <p className="text-sm font-black text-[var(--text-primary)]">{label}</p>
        {description && <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
          checked ? "bg-[var(--accent)]" : "bg-slate-300",
        )}
      >
        <span
          className={cn(
            "absolute top-1 h-5 w-5 rounded-full bg-[var(--surface)] shadow-sm transition-transform",
            checked ? "translate-x-6" : "translate-x-1",
          )}
        />
      </button>
    </div>
  );
}
