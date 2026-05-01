"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/glass-card";
import { UserPlus, FlaskConical, Scissors, Pill, LogOut as LogOutIcon, CalendarCheck } from "lucide-react";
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
  admission: "bg-emerald-100 text-emerald-600",
  lab: "bg-blue-100 text-blue-600",
  surgery: "bg-red-100 text-red-600",
  pharmacy: "bg-violet-100 text-violet-600",
  discharge: "bg-amber-100 text-amber-600",
  appointment: "bg-teal-100 text-teal-600",
};

interface ActivityFeedProps {
  activities: ActivityLog[];
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-brand-text">Recent Activity</h3>
          <p className="text-xs text-brand-muted mt-0.5">Latest hospital events</p>
        </div>
        <button className="text-xs text-brand-primary font-semibold hover:underline">View All</button>
      </div>
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = typeIcons[activity.type] || CalendarCheck;
          const colorClass = typeColors[activity.type] || "bg-gray-100 text-gray-600";
          return (
            <div key={activity.id} className="flex items-start gap-3 group">
              <div className={cn("p-2 rounded-lg shrink-0", colorClass)}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-brand-text leading-snug">{activity.action}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-medium text-brand-primary">{activity.user}</span>
                  <span className="text-xs text-brand-muted">·</span>
                  <span className="text-xs text-brand-muted">{activity.timestamp}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
