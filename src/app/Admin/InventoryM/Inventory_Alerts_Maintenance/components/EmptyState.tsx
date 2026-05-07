import React from "react";
import { CheckCircle2 } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <CheckCircle2 className="mb-4 h-12 w-12 text-[#00A6A6]/30" />
      <h3 className="text-base font-black text-[#17283A]">{title}</h3>
      <p className="mt-1 text-sm text-[#64748B]">{description}</p>
    </div>
  );
}
