"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/glass-card";
import { AlertTriangle, AlertCircle, Info } from "lucide-react";
import type { CriticalAlert } from "@/lib/types";

const severityConfig = {
  critical: {
    icon: AlertTriangle,
    bg: "bg-[#D4145A]/10 border-[#D4145A]/20",
    text: "text-[#D4145A]",
    dot: "bg-[#D4145A]",
  },
  warning: {
    icon: AlertCircle,
    bg: "bg-amber-50 border-amber-200",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },
  info: {
    icon: Info,
    bg: "bg-blue-50 border-blue-200",
    text: "text-blue-700",
    dot: "bg-blue-500",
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
          <div className="rounded-2xl bg-[#D4145A]/10 p-2">
            <AlertTriangle className="h-4 w-4 text-[#D4145A]" />
          </div>
          <div>
            <h3 className="text-lg font-black text-[#17283A] dark:text-white">
              Critical Alerts
            </h3>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[#64748B]">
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
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                    {alert.description}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-[10px] text-[#64748B]">
                      {alert.department}
                    </span>
                    <span className="text-[10px] text-[#64748B]">/</span>
                    <span className="text-[10px] text-[#64748B]">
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
