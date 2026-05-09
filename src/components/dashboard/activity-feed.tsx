"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/glass-card";
import {
  UserPlus,
  FlaskConical,
  Scissors,
  Pill,
  LogOut as LogOutIcon,
  CalendarCheck,
} from "lucide-react";
import type { ActivityLog } from "@/lib/types";

const typeIcons: Record<string, React.ElementType> = {
  admission: UserPlus,
  lab: FlaskConical,
  surgery: Scissors,
  pharmacy: Pill,
  discharge: LogOutIcon,
  appointment: CalendarCheck,
};

const typeColors: Record<string, string> = {
  admission: "bg-[var(--primary-container)] text-[var(--primary)]",
  lab: "bg-[var(--color-status-completed-bg)] text-[var(--color-status-completed)]",
  surgery: "bg-[var(--accent)]/10 text-[var(--accent)]",
  pharmacy: "bg-[var(--color-status-rounds-bg)] text-[var(--color-status-rounds)]",
  discharge: "bg-[var(--color-status-pending-bg)] text-[var(--color-status-pending)]",
  appointment: "bg-[var(--primary-container)] text-[var(--primary)]",
};

interface ActivityFeedProps {
  activities: ActivityLog[];
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <GlassCard>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-black text-[var(--text-primary)]">
            Recent Activity
          </h3>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
            Latest hospital events
          </p>
        </div>
        <button className="text-xs font-black text-[var(--accent)] hover:underline">
          View All
        </button>
      </div>
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = typeIcons[activity.type] || CalendarCheck;
          const colorClass =
            typeColors[activity.type] || "bg-slate-100 text-slate-600";
          return (
            <div key={activity.id} className="group flex items-start gap-3">
              <div className={cn("shrink-0 rounded-2xl p-2", colorClass)}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold leading-snug text-[var(--text-primary)]">
                  {activity.action}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-xs font-bold text-[var(--primary)]">
                    {activity.user}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">/</span>
                  <span className="text-xs text-[var(--text-secondary)]">
                    {activity.timestamp}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
