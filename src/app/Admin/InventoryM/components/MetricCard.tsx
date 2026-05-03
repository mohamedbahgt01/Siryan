import React from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtext: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  alert?: boolean;
}

export function MetricCard({ title, value, subtext, icon, trend, alert }: MetricCardProps) {
  return (
    <Card className="p-6 flex flex-col justify-between bg-white rounded-2xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider w-24 leading-relaxed">
          {title}
        </h3>
        <div className={cn(
          "p-2 rounded-lg",
          alert ? "bg-rose-50 text-rose-500" : "bg-teal-50 text-teal-600"
        )}>
          {icon}
        </div>
      </div>
      <div>
        <div className={cn(
          "text-3xl font-bold mb-1",
          alert ? "text-rose-600" : "text-gray-900"
        )}>
          {value}
        </div>
        <p className="text-sm text-gray-500 flex items-center">
          {trend === "up" && (
            <span className="text-teal-600 font-medium mr-1 flex items-center">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
                <path d="M1.5 8.5L4.5 5.5L6.5 7.5L10.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M7.5 3.5H10.5V6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          )}
          {subtext}
        </p>
      </div>
    </Card>
  );
}
