"use client";

import React from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Progress } from "@/components/ui/progress";
import type { DepartmentLoad } from "@/lib/types";

interface DepartmentLoadCardProps {
  departments: DepartmentLoad[];
}

export function DepartmentLoadCard({ departments }: DepartmentLoadCardProps) {
  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-black text-[var(--text-primary)]">Department Load</h3>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]">Current capacity utilization</p>
        </div>
      </div>
      <div className="space-y-4">
        {departments.map((dept) => (
          <div key={dept.id}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-bold text-[var(--text-primary)]">{dept.name}</span>
              <span className="text-xs font-semibold" style={{ color: dept.color }}>
                {dept.load}%
              </span>
            </div>
            <Progress value={dept.load} indicatorColor={dept.color} className="h-1.5" />
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
