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
      className="hover:shadow-md hover:scale-[1.01] transition-all duration-300 group"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 rounded-xl bg-brand-primary/10 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
          <Icon className="h-5 w-5" />
        </div>
        <div className={cn(
          "flex items-center gap-1 text-xs font-semibold rounded-full px-2 py-0.5",
          metric.trend === "up" && "text-emerald-600 bg-emerald-50",
          metric.trend === "down" && "text-red-600 bg-red-50",
          metric.trend === "neutral" && "text-gray-500 bg-gray-50"
        )}>
          <TrendIcon className="h-3 w-3" />
          {metric.change !== 0 && `${Math.abs(metric.change)}%`}
        </div>
      </div>
      <p className="text-2xl font-bold text-brand-text mb-1">{metric.value}</p>
      <p className="text-xs text-brand-muted">{metric.label}</p>
      <p className="text-[10px] text-brand-muted/60 mt-1">{metric.changeLabel}</p>
    </GlassCard>
  );
}
