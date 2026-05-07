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
    <Card className="flex flex-col justify-between p-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="w-28 text-xs font-black uppercase leading-relaxed tracking-[0.16em] text-[#64748B]">
          {title}
        </h3>
        <div className={cn(
          "p-2 rounded-lg",
          alert ? "bg-[#D4145A]/10 text-[#D4145A]" : "bg-[#00A6A6]/10 text-[#008B8B]"
        )}>
          {icon}
        </div>
      </div>
      <div>
        <div className={cn(
          "text-3xl font-bold mb-1",
          alert ? "text-[#D4145A]" : "text-[#17283A]"
        )}>
          {value}
        </div>
        <p className="flex items-center text-sm font-medium text-[#64748B]">
          {trend === "up" && (
            <span className="mr-1 flex items-center font-bold text-[#008B8B]">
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
