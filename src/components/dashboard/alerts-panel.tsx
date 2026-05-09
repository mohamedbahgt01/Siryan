"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/glass-card";
import { AlertTriangle, AlertCircle, Info } from "lucide-react";
import type { CriticalAlert } from "@/lib/types";

const severityConfig = {
  critical: {
    icon: AlertTriangle,
    bg: "bg-[var(--color-status-cancelled-bg)] border-[var(--color-status-cancelled)]/20",
    text: "text-[var(--color-status-cancelled)]",
    dot: "bg-[var(--color-status-cancelled)]",
  },
  warning: {
    icon: AlertCircle,
    bg: "bg-[var(--color-status-pending-bg)] border-[var(--color-status-pending)]/20",
    text: "text-[var(--color-status-pending)]",
    dot: "bg-[var(--color-status-pending)]",
  },
  info: {
    icon: Info,
    bg: "bg-[var(--color-status-completed-bg)] border-[var(--color-status-completed)]/20",
    text: "text-[var(--color-status-completed)]",
    dot: "bg-[var(--color-status-completed)]",
  },
};

interface AlertsPanelProps {
  alerts: CriticalAlert[];
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <GlassCard>
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-[var(--accent)]/10 p-2">
            <AlertTriangle className="h-4 w-4 text-[var(--accent)]" />
          </div>
          <div>
            <h3 className="text-lg font-black text-[var(--text-primary)]">
              Critical Alerts
            </h3>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              {alerts.length} active alerts
            </p>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        {alerts.map((alert) => {
          const config = severityConfig[alert.severity];
          const Icon = config.icon;
          return (
            <div key={alert.id} className={cn("rounded-2xl border p-3", config.bg)}>
              <div className="flex items-start gap-3">
                <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", config.text)} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className={cn("text-sm font-black", config.text)}>
                      {alert.title}
                    </h4>
                    <span className={cn("h-1.5 w-1.5 rounded-full animate-pulse", config.dot)} />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {alert.description}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-[10px] text-[var(--text-muted)]">
                      {alert.department}
                    </span>
                    <span className="text-[10px] text-[var(--text-muted)]">/</span>
                    <span className="text-[10px] text-[var(--text-muted)]">
                      {alert.timestamp}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
