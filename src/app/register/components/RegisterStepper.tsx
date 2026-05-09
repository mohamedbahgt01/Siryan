"use client";

import { Check } from "lucide-react";
import type { RegisterStep } from "../types/register";

const steps: Array<{ id: RegisterStep; label: string; title: string }> = [
  { id: 1, label: "Personal", title: "Personal information" },
  { id: 2, label: "Details", title: "Detailed information" },
  { id: 3, label: "Security", title: "Security" },
];

type RegisterStepperProps = {
  currentStep: RegisterStep;
};

export function RegisterStepper({ currentStep }: RegisterStepperProps) {
  const progress = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="relative overflow-hidden rounded-t-[1.75rem] bg-[var(--surface-raised)] px-5 py-7 sm:px-8 sm:py-8">
      <div className="absolute left-1/2 top-0 h-48 w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,20,90,0.12),rgba(0,166,166,0.10)_42%,transparent_70%)] blur-3xl" />
      <h1 className="relative text-3xl font-black leading-tight text-[var(--text-primary)] sm:text-4xl">
        Create your Account
      </h1>

      <div
        className="relative mt-7"
        aria-label={`Registration progress, step ${currentStep} of ${steps.length}`}
      >
        <div
          aria-hidden="true"
          className="absolute left-[16.666%] right-[16.666%] top-6 h-1 rounded-full bg-[var(--border)]"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#D4145A] to-[#8B5CF6] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <ol className="relative grid grid-cols-3 gap-2">
          {steps.map((step) => {
            const isActive = step.id === currentStep;
            const isCompleted = step.id < currentStep;

            return (
              <li key={step.id} className="flex flex-col items-center gap-3">
                <div
                  className={`z-10 flex h-12 w-12 items-center justify-center rounded-full border text-lg font-black transition-colors ${
                    isActive || isCompleted
                      ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                      : "border-[var(--border)] bg-white text-[var(--text-secondary)]"
                  }`}
                  aria-current={isActive ? "step" : undefined}
                  title={step.title}
                >
                  {isCompleted ? (
                    <Check aria-hidden="true" className="h-5 w-5" />
                  ) : (
                    step.id
                  )}
                </div>
                <span
                  className={`text-center text-sm font-black sm:text-base ${
                    isActive ? "text-[var(--accent)]" : "text-[var(--text-secondary)]"
                  }`}
                >
                  {step.label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
