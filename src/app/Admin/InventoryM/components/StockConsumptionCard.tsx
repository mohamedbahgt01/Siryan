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
        <h3 className="text-xl font-black text-[#17283A]">Stock Consumption Trends</h3>
        <div className="flex items-center space-x-1 rounded-2xl border border-[#E8E2D8] bg-[#FAF7EF] p-1">
          <button
            onClick={() => setView("Weekly")}
            className={cn(
              "px-4 py-1.5 text-sm font-medium rounded-md transition-colors",
              view === "Weekly" ? "bg-white text-[#17283A] shadow-sm border border-[#E8E2D8]" : "text-[#64748B] hover:text-[#17283A]"
            )}
          >
            Weekly
          </button>
          <button
            onClick={() => setView("Monthly")}
            className={cn(
              "px-4 py-1.5 text-sm font-medium rounded-md transition-colors",
              view === "Monthly" ? "bg-[#D4145A] text-white shadow-sm" : "text-[#64748B] hover:text-[#17283A]"
            )}
          >
            Monthly
          </button>
        </div>
      </div>
      
      <div className="flex-1 min-h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E8E2D8" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748B', fontSize: 12 }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748B', fontSize: 12 }}
              tickFormatter={(value) => value >= 1000 ? `${value / 1000}k` : value}
            />
            <Tooltip 
              cursor={{ fill: '#FAF7EF' }}
              contentStyle={{ borderRadius: '16px', border: '1px solid #E8E2D8', boxShadow: '0 18px 50px rgba(23,40,58,0.12)' }}
            />
            <Bar 
              dataKey="value" 
              fill="#D4145A" 
              radius={[4, 4, 0, 0]} 
              barSize={view === 'Monthly' ? 40 : 60}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
