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
          <h3 className="text-lg font-black text-[#17283A] dark:text-white">Patient Volume & Revenue</h3>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[#64748B]">12-month trend overview</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-[#D4145A]" />
            <span className="text-xs font-semibold text-[#64748B]">Patients</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-[#00A6A6]" />
            <span className="text-xs font-semibold text-[#64748B]">Revenue</span>
          </div>
        </div>
      </div>
      <div className="h-[280px] -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="patientGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D4145A" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#D4145A" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00A6A6" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#00A6A6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D8" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748B" }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748B" }} />
            <Tooltip
              contentStyle={{
                background: "rgba(255,255,255,0.9)",
                backdropFilter: "blur(10px)",
                border: "1px solid #E8E2D8",
                borderRadius: "16px",
                boxShadow: "0 18px 50px rgba(23,40,58,0.12)",
                fontSize: "12px",
              }}
            />
            <Area type="monotone" dataKey="patients" stroke="#D4145A" strokeWidth={2.5} fill="url(#patientGrad)" />
            <Area type="monotone" dataKey="revenue" stroke="#00A6A6" strokeWidth={2.5} fill="url(#revenueGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
