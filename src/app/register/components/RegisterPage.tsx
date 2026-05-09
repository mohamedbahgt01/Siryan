"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import type {
  RegisterFormErrors,
  RegisterFormValues,
  RegisterPayload,
  RegisterStep,
} from "../types/register";
import {
  buildRegisterPayload,
  validateAllRegisterSteps,
  validateDetailedInfoStep,
  validatePersonalStep,
  validateSecurityStep,
} from "../utils/register-validation";
import { DetailedInfoStep } from "./DetailedInfoStep";
import { PersonalInfoStep } from "./PersonalInfoStep";
import { RegisterStepper } from "./RegisterStepper";
import { SecurityStep } from "./SecurityStep";
import { StepActions } from "./StepActions";

const initialValues: RegisterFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  pronouns: "",
  nationalId: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  country: "",
  postalCode: "",
  bloodType: "",
  emergencyContactName: "",
  emergencyContactPhone: "",
  password: "",
  confirmPassword: "",
  securityQuestion: "",
  securityAnswer: "",
  acceptedTerms: false,
};

function validateCurrentStep(step: RegisterStep, values: RegisterFormValues) {
  if (step === 1) return validatePersonalStep(values);
  if (step === 2) return validateDetailedInfoStep(values);
  return validateSecurityStep(values);
}

function getFirstInvalidStep(errors: RegisterFormErrors): RegisterStep {
  const personalFields: Array<keyof RegisterFormValues> = [
    "firstName",
    "lastName",
    "email",
    "phone",
    "dateOfBirth",
  ];
  const detailedFields: Array<keyof RegisterFormValues> = [
    "nationalId",
    "addressLine1",
    "city",
    "state",
    "country",
    "postalCode",
    "bloodType",
    "emergencyContactName",
    "emergencyContactPhone",
  ];

  if (personalFields.some((field) => errors[field])) return 1;
  if (detailedFields.some((field) => errors[field])) return 2;
  return 3;
}

function simulateAccountCreation(payload: RegisterPayload) {
  void payload;

  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, 900);
  });
}

export function RegisterPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<RegisterStep>(1);
  const [values, setValues] = useState<RegisterFormValues>(initialValues);
  const [errors, setErrors] = useState<RegisterFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  function handleFieldChange<K extends keyof RegisterFormValues>(
    field: K,
    value: RegisterFormValues[K],
  ) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    if (feedback) setFeedback(null);
  }

  function handleNextStep() {
    const validationErrors = validateCurrentStep(currentStep, values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setCurrentStep((step) => (step === 1 ? 2 : 3));
  }

  function handleBackStep() {
    setErrors({});
    setCurrentStep((step) => (step === 3 ? 2 : 1));
  }

  function handleCancel() {
    router.push("/login");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateAllRegisterSteps(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setCurrentStep(getFirstInvalidStep(validationErrors));
      return;
    }

    setErrors({});
    setFeedback(null);
    setIsSubmitting(true);

    try {
      const payload = buildRegisterPayload(values);
      await simulateAccountCreation(payload);
      setFeedback("Account created successfully. Redirecting to login...");
      window.setTimeout(() => router.push("/login"), 900);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[var(--surface)] px-4 py-6 text-[var(--text-primary)] selection:bg-[var(--accent)] selection:text-white sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl rounded-[1.75rem] border border-[var(--border)] bg-white shadow-[0_24px_70px_rgba(23,40,58,0.10)]">
        <RegisterStepper currentStep={currentStep} />

        <form
          onSubmit={handleSubmit}
          noValidate
          className="px-5 py-8 sm:px-8 sm:py-10 lg:px-12"
        >
          {feedback ? (
            <div
              role="status"
              className="mb-6 rounded-xl border border-[#059669]/30 bg-[#059669]/10 px-4 py-3 text-sm font-bold text-[#059669]"
            >
              {feedback}
            </div>
          ) : null}

          {currentStep === 1 ? (
            <PersonalInfoStep
              values={values}
              errors={errors}
              onFieldChange={handleFieldChange}
            />
          ) : null}

          {currentStep === 2 ? (
            <DetailedInfoStep
              values={values}
              errors={errors}
              onFieldChange={handleFieldChange}
            />
          ) : null}

          {currentStep === 3 ? (
            <SecurityStep
              values={values}
              errors={errors}
              onFieldChange={handleFieldChange}
            />
          ) : null}

          {currentStep === 1 ? (
            <StepActions
              left={
                <button
                  type="button"
                  onClick={handleCancel}
                  className="h-12 cursor-pointer rounded-xl px-6 text-base font-black text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
                >
                  Cancel
                </button>
              }
              right={
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D4145A] px-7 text-base font-black text-white shadow-[0_16px_36px_rgba(212,20,90,0.25)] transition-colors hover:bg-[#A9154D] focus:outline-none focus:ring-2 focus:ring-[#D4145A] focus:ring-offset-2 focus:ring-offset-[#FFFDF7]"
                >
                  Next Step
                  <ArrowRight aria-hidden="true" className="h-5 w-5" />
                </button>
              }
            />
          ) : null}

          {currentStep === 2 ? (
            <StepActions
              left={
                <button
                  type="button"
                  onClick={handleBackStep}
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl px-6 text-base font-black text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
                >
                  <ArrowLeft aria-hidden="true" className="h-5 w-5" />
                  Back
                </button>
              }
              right={
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D4145A] px-7 text-base font-black text-white shadow-[0_16px_36px_rgba(212,20,90,0.25)] transition-colors hover:bg-[#A9154D] focus:outline-none focus:ring-2 focus:ring-[#D4145A] focus:ring-offset-2 focus:ring-offset-[#FFFDF7]"
                >
                  Next Step
                  <ArrowRight aria-hidden="true" className="h-5 w-5" />
                </button>
              }
            />
          ) : null}

          {currentStep === 3 ? (
            <StepActions
              left={
                <button
                  type="button"
                  onClick={handleBackStep}
                  disabled={isSubmitting}
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl px-6 text-base font-black text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <ArrowLeft aria-hidden="true" className="h-5 w-5" />
                  Back
                </button>
              }
              right={
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D4145A] px-7 text-base font-black text-white shadow-[0_16px_36px_rgba(212,20,90,0.25)] transition-colors hover:bg-[#A9154D] focus:outline-none focus:ring-2 focus:ring-[#D4145A] focus:ring-offset-2 focus:ring-offset-[#FFFDF7] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        aria-hidden="true"
                        className="h-5 w-5 animate-spin"
                      />
                      Creating...
                    </>
                  ) : (
                    "Create Account"
                  )}
                </button>
              }
            />
          ) : null}
        </form>
      </div>
    </main>
  );
}
