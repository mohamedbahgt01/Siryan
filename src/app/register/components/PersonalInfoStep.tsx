"use client";

import type {
  PronounsOption,
  RegisterFormErrors,
  RegisterFormValues,
} from "../types/register";
import { RegisterFormInput } from "./RegisterFormInput";
import { RegisterFormSelect } from "./RegisterFormSelect";

type PersonalInfoStepProps = {
  values: RegisterFormValues;
  errors: RegisterFormErrors;
  onFieldChange: <K extends keyof RegisterFormValues>(
    field: K,
    value: RegisterFormValues[K],
  ) => void;
};

const pronounsOptions: Array<{ value: PronounsOption; label: string }> = [
  { value: "He/Him", label: "He/Him" },
  { value: "She/Her", label: "She/Her" },
  { value: "They/Them", label: "They/Them" },
  { value: "Prefer not to say", label: "Prefer not to say" },
];

export function PersonalInfoStep({
  values,
  errors,
  onFieldChange,
}: PersonalInfoStepProps) {
  return (
    <section aria-labelledby="personal-information-title" className="space-y-6">
      <div>
        <h2
          id="personal-information-title"
          className="text-2xl font-black text-[var(--text-primary)] sm:text-3xl"
        >
          Personal Information
        </h2>
        <p className="mt-2 max-w-3xl text-base font-medium leading-7 text-[var(--text-secondary)]">
          Please provide your legal name and contact details to begin setting up
          your profile.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <RegisterFormInput
          id="firstName"
          name="firstName"
          label="First Name"
          placeholder="Dr. Jane"
          value={values.firstName}
          onChange={(event) => onFieldChange("firstName", event.target.value)}
          error={errors.firstName}
          autoComplete="given-name"
          required
        />
        <RegisterFormInput
          id="lastName"
          name="lastName"
          label="Last Name"
          placeholder="Doe"
          value={values.lastName}
          onChange={(event) => onFieldChange("lastName", event.target.value)}
          error={errors.lastName}
          autoComplete="family-name"
          required
        />
        <RegisterFormInput
          id="email"
          name="email"
          label="Professional Email"
          type="email"
          placeholder="jane.doe@hospital.org"
          value={values.email}
          onChange={(event) => onFieldChange("email", event.target.value)}
          error={errors.email}
          autoComplete="email"
          required
        />
        <RegisterFormInput
          id="phone"
          name="phone"
          label="Phone Number"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={values.phone}
          onChange={(event) => onFieldChange("phone", event.target.value)}
          error={errors.phone}
          autoComplete="tel"
          required
        />
        <RegisterFormInput
          id="dateOfBirth"
          name="dateOfBirth"
          label="Date of Birth"
          type="date"
          value={values.dateOfBirth}
          onChange={(event) => onFieldChange("dateOfBirth", event.target.value)}
          error={errors.dateOfBirth}
          required
        />
        <RegisterFormSelect
          id="pronouns"
          name="pronouns"
          label="Pronouns (Optional)"
          value={values.pronouns}
          onChange={(event) =>
            onFieldChange("pronouns", event.target.value as PronounsOption)
          }
          options={pronounsOptions}
          placeholder="Select pronouns"
          error={errors.pronouns}
        />
      </div>
    </section>
  );
}
