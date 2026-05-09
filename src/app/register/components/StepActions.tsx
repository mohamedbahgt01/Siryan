"use client";

import type { ReactNode } from "react";

type StepActionsProps = {
  left: ReactNode;
  right: ReactNode;
};

export function StepActions({ left, right }: StepActionsProps) {
  return (
    <div className="mt-8 flex flex-col-reverse gap-4 border-t border-[var(--border)] pt-8 sm:flex-row sm:items-center sm:justify-between">
      {left}
      {right}
    </div>
  );
}
