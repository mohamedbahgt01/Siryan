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
  admission: "bg-[#00A6A6]/10 text-[#008B8B]",
  lab: "bg-blue-100 text-blue-600",
  surgery: "bg-[#D4145A]/10 text-[#D4145A]",
  pharmacy: "bg-violet-100 text-violet-600",
  discharge: "bg-amber-100 text-amber-600",
  appointment: "bg-[#00A6A6]/10 text-[#008B8B]",
};

interface ActivityFeedProps {
  activities: ActivityLog[];
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <GlassCard>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-black text-[#17283A] dark:text-white">
            Recent Activity
          </h3>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[#64748B]">
            Latest hospital events
          </p>
        </div>
        <button className="text-xs font-black text-[#D4145A] hover:underline">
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
                <p className="text-sm font-semibold leading-snug text-[#17283A] dark:text-white">
                  {activity.action}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-xs font-bold text-[#008B8B]">
                    {activity.user}
                  </span>
                  <span className="text-xs text-[#64748B]">/</span>
                  <span className="text-xs text-[#64748B]">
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
