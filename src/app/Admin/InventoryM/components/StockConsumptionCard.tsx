"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { cn } from "@/lib/utils";
import { monthlyChartData, weeklyChartData } from "../data/inventory-dashboard-data";

export function StockConsumptionCard() {
  const [view, setView] = useState<"Weekly" | "Monthly">("Monthly");

  const data = view === "Monthly" ? monthlyChartData : weeklyChartData;

  return (
    <Card className="flex h-full flex-col p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-black text-[var(--text-primary)]">Stock Consumption Trends</h3>
        <div className="flex items-center space-x-1 rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-1">
          <button
            onClick={() => setView("Weekly")}
            className={cn(
              "px-4 py-1.5 text-sm font-medium rounded-md transition-colors",
              view === "Weekly" ? "bg-[var(--surface)] text-[var(--text-primary)] shadow-sm border border-[var(--border)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            )}
          >
            Weekly
          </button>
          <button
            onClick={() => setView("Monthly")}
            className={cn(
              "px-4 py-1.5 text-sm font-medium rounded-md transition-colors",
              view === "Monthly" ? "bg-[var(--accent)] text-white shadow-sm" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            )}
          >
            Monthly
          </button>
        </div>
      </div>
      
      <div className="flex-1 min-h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
              tickFormatter={(value) => value >= 1000 ? `${value / 1000}k` : value}
            />
            <Tooltip
              cursor={{ fill: 'var(--surface-raised)' }}
              contentStyle={{ borderRadius: '16px', border: '1px solid var(--border)', boxShadow: '0 18px 50px rgba(23,40,58,0.12)', background: 'var(--card-bg)' }}
            />
            <Bar
              dataKey="value"
              fill="var(--accent)"
              radius={[4, 4, 0, 0]}
              barSize={view === 'Monthly' ? 40 : 60}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
