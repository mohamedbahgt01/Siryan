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
    <Card className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900">Stock Consumption Trends</h3>
        <div className="flex items-center space-x-1 bg-gray-50 p-1 rounded-lg border border-gray-100">
          <button
            onClick={() => setView("Weekly")}
            className={cn(
              "px-4 py-1.5 text-sm font-medium rounded-md transition-colors",
              view === "Weekly" ? "bg-white text-gray-900 shadow-sm border border-gray-200" : "text-gray-500 hover:text-gray-700"
            )}
          >
            Weekly
          </button>
          <button
            onClick={() => setView("Monthly")}
            className={cn(
              "px-4 py-1.5 text-sm font-medium rounded-md transition-colors",
              view === "Monthly" ? "bg-teal-600 text-white shadow-sm" : "text-gray-500 hover:text-gray-700"
            )}
          >
            Monthly
          </button>
        </div>
      </div>
      
      <div className="flex-1 min-h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6b7280', fontSize: 12 }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6b7280', fontSize: 12 }}
              tickFormatter={(value) => value >= 1000 ? `${value / 1000}k` : value}
            />
            <Tooltip 
              cursor={{ fill: '#f3f4f6' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Bar 
              dataKey="value" 
              fill="#0d9488" 
              radius={[4, 4, 0, 0]} 
              barSize={view === 'Monthly' ? 40 : 60}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
