"use client";

import React from "react";
import { GlassCard } from "@/components/ui/glass-card";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from "recharts";
import type { ChartDataPoint } from "@/lib/types";

interface RevenueChartProps {
  data: ChartDataPoint[];
}

export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-black text-[var(--text-primary)]">Patient Volume & Revenue</h3>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]">12-month trend overview</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            <span className="text-xs font-semibold text-[var(--text-secondary)]">Patients</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
            <span className="text-xs font-semibold text-[var(--text-secondary)]">Revenue</span>
          </div>
        </div>
      </div>
      <div className="h-[280px] -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="patientGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.22} />
                <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--text-secondary)" }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--text-secondary)" }} />
            <Tooltip
              contentStyle={{
                background: "var(--card-bg)",
                backdropFilter: "blur(10px)",
                border: "1px solid var(--card-border)",
                borderRadius: "16px",
                boxShadow: "0 18px 50px var(--card-shadow)",
                fontSize: "12px",
                color: "var(--text-primary)",
              }}
            />
            <Area type="monotone" dataKey="patients" stroke="var(--accent)" strokeWidth={2.5} fill="url(#patientGrad)" />
            <Area type="monotone" dataKey="revenue" stroke="#8B5CF6" strokeWidth={2.5} fill="url(#revenueGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
