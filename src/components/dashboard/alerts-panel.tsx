"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/glass-card";
import { AlertTriangle, AlertCircle, Info } from "lucide-react";
import type { CriticalAlert } from "@/lib/types";

const severityConfig = {
  critical: { icon: AlertTriangle, bg: "bg-red-50 border-red-200", text: "text-red-700", dot: "bg-red-500" },
  warning: { icon: AlertCircle, bg: "bg-amber-50 border-amber-200", text: "text-amber-700", dot: "bg-amber-500" },
  info: { icon: Info, bg: "bg-blue-50 border-blue-200", text: "text-blue-700", dot: "bg-blue-500" },
};

interface AlertsPanelProps {
  alerts: CriticalAlert[];
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-red-100 rounded-lg">
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </div>
          <div>
            <h3 className="font-semibold text-brand-text">Critical Alerts</h3>
            <p className="text-xs text-brand-muted mt-0.5">{alerts.length} active alerts</p>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        {alerts.map((alert) => {
          const config = severityConfig[alert.severity];
          const Icon = config.icon;
          return (
            <div
              key={alert.id}
              className={cn("p-3 rounded-xl border", config.bg)}
            >
              <div className="flex items-start gap-3">
                <Icon className={cn("h-4 w-4 mt-0.5 shrink-0", config.text)} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className={cn("text-sm font-semibold", config.text)}>{alert.title}</h4>
                    <span className={cn("h-1.5 w-1.5 rounded-full animate-pulse", config.dot)} />
                  </div>
                  <p className="text-xs text-brand-muted mt-1 leading-relaxed">{alert.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] text-brand-muted">{alert.department}</span>
                    <span className="text-[10px] text-brand-muted">·</span>
                    <span className="text-[10px] text-brand-muted">{alert.timestamp}</span>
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
