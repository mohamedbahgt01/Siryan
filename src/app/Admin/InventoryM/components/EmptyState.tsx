import React from "react";
import { AlertCircle } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <AlertCircle className="mb-4 h-10 w-10 text-[#D4145A]/25" />
      <h3 className="text-sm font-black text-[#17283A]">{title}</h3>
      <p className="mt-1 text-sm text-[#64748B]">{description}</p>
    </div>
  );
}
