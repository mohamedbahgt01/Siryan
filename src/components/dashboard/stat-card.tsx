"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/glass-card";
import { Users, BedDouble, DollarSign, Stethoscope, TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { DashboardMetric } from "@/lib/types";

const iconMap: Record<string, React.ElementType> = {
  Users, Bed: BedDouble, DollarSign, Stethoscope,
};

const trendIcons = { up: TrendingUp, down: TrendingDown, neutral: Minus };

interface StatCardProps {
  metric: DashboardMetric;
  index?: number;
}

export function StatCard({ metric, index = 0 }: StatCardProps) {
  const Icon = iconMap[metric.icon] || Users;
  const TrendIcon = trendIcons[metric.trend];

  return (
    <GlassCard
      className="group hover:-translate-y-0.5 hover:shadow-[0_24px_70px_rgba(23,40,58,0.12)]"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="rounded-2xl bg-[var(--accent)]/10 p-3 text-[var(--accent)] transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-white">
          <Icon className="h-5 w-5" />
        </div>
        <div className={cn(
          "flex items-center gap-1 text-xs font-semibold rounded-full px-2 py-0.5",
          metric.trend === "up" && "text-[#059669] bg-[#059669]/10",
          metric.trend === "down" && "text-[var(--accent)] bg-[var(--accent)]/10",
          metric.trend === "neutral" && "text-[var(--text-secondary)] bg-[var(--surface-raised)]"
        )}>
          <TrendIcon className="h-3 w-3" />
          {metric.change !== 0 && `${Math.abs(metric.change)}%`}
        </div>
      </div>
      <p className="mb-1 text-3xl font-black text-[var(--text-primary)]">{metric.value}</p>
      <p className="text-sm font-bold text-[var(--text-secondary)]">{metric.label}</p>
      <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">{metric.changeLabel}</p>
    </GlassCard>
  );
}
