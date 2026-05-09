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
        <h3 className="w-28 text-xs font-black uppercase leading-relaxed tracking-[0.16em] text-[var(--text-secondary)]">
          {title}
        </h3>
        <div className={cn(
          "p-2 rounded-lg",
          alert ? "bg-[var(--accent)]/10 text-[var(--accent)]" : "bg-[#8B5CF6]/10 text-[#8B5CF6]"
        )}>
          {icon}
        </div>
      </div>
      <div>
        <div className={cn(
          "text-3xl font-bold mb-1",
          alert ? "text-[var(--accent)]" : "text-[var(--text-primary)]"
        )}>
          {value}
        </div>
        <p className="flex items-center text-sm font-medium text-[var(--text-secondary)]">
          {trend === "up" && (
            <span className="mr-1 flex items-center font-bold text-[#059669]">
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
