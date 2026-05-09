"use client";

import type {
  RegisterFormErrors,
  RegisterFormValues,
  SecurityQuestionOption,
} from "../types/register";
import { PasswordInput } from "./PasswordInput";
import { RegisterFormInput } from "./RegisterFormInput";
import { RegisterFormSelect } from "./RegisterFormSelect";

type SecurityStepProps = {
  values: RegisterFormValues;
  errors: RegisterFormErrors;
  onFieldChange: <K extends keyof RegisterFormValues>(
    field: K,
    value: RegisterFormValues[K],
  ) => void;
};

const securityQuestionOptions: Array<{
  value: SecurityQuestionOption;
  label: string;
}> = [
  {
    value: "What was the name of your first school?",
    label: "What was the name of your first school?",
  },
  {
    value: "What city were you born in?",
    label: "What city were you born in?",
  },
  {
    value: "What was your first pet's name?",
    label: "What was your first pet's name?",
  },
  {
    value: "What is your mother's maiden name?",
    label: "What is your mother's maiden name?",
  },
];

export function SecurityStep({
  values,
  errors,
  onFieldChange,
}: SecurityStepProps) {
  return (
    <section aria-labelledby="security-title" className="space-y-6">
      <div>
        <h2
          id="security-title"
          className="text-2xl font-black text-[var(--text-primary)] sm:text-3xl"
        >
          Security
        </h2>
        <p className="mt-2 max-w-3xl text-base font-medium leading-7 text-[var(--text-secondary)]">
          Create a secure password and review your account settings.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <PasswordInput
          id="password"
          name="password"
          label="Password"
          placeholder="Enter a secure password"
          value={values.password}
          onChange={(event) => onFieldChange("password", event.target.value)}
          error={errors.password}
          autoComplete="new-password"
          required
        />
        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm Password"
          placeholder="Confirm your password"
          value={values.confirmPassword}
          onChange={(event) =>
            onFieldChange("confirmPassword", event.target.value)
          }
          error={errors.confirmPassword}
          autoComplete="new-password"
          required
        />
        <div className="md:col-span-2">
          <RegisterFormSelect
            id="securityQuestion"
            name="securityQuestion"
            label="Security Question"
            value={values.securityQuestion}
            onChange={(event) =>
              onFieldChange(
                "securityQuestion",
                event.target.value as SecurityQuestionOption,
              )
            }
            options={securityQuestionOptions}
            placeholder="Select a security question"
            error={errors.securityQuestion}
            required
          />
        </div>
        <div className="md:col-span-2">
          <RegisterFormInput
            id="securityAnswer"
            name="securityAnswer"
            label="Security Answer"
            value={values.securityAnswer}
            onChange={(event) =>
              onFieldChange("securityAnswer", event.target.value)
            }
            error={errors.securityAnswer}
            autoComplete="off"
            required
          />
        </div>
      </div>

      <div>
        <div className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-white p-4">
          <input
            id="acceptedTerms"
            name="acceptedTerms"
            type="checkbox"
            checked={values.acceptedTerms}
            onChange={(event) =>
              onFieldChange("acceptedTerms", event.target.checked)
            }
            aria-invalid={Boolean(errors.acceptedTerms)}
            aria-describedby={
              errors.acceptedTerms ? "acceptedTerms-error" : undefined
            }
            className="mt-1 h-5 w-5 cursor-pointer rounded border-[var(--border)] text-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/30"
            required
          />
          <label
            htmlFor="acceptedTerms"
            className="cursor-pointer text-sm font-semibold leading-6 text-[var(--text-primary)]"
          >
            I agree to the Terms &amp; Conditions and Privacy Policy.
          </label>
        </div>
        {errors.acceptedTerms ? (
          <p
            id="acceptedTerms-error"
            role="alert"
            className="mt-2 text-sm font-medium text-[#BA1A1A]"
          >
            {errors.acceptedTerms}
          </p>
        ) : null}
      </div>
    </section>
  );
}
