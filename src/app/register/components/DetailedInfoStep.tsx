"use client";

import type {
  BloodType,
  RegisterFormErrors,
  RegisterFormValues,
} from "../types/register";
import { RegisterFormInput } from "./RegisterFormInput";
import { RegisterFormSelect } from "./RegisterFormSelect";

type DetailedInfoStepProps = {
  values: RegisterFormValues;
  errors: RegisterFormErrors;
  onFieldChange: <K extends keyof RegisterFormValues>(
    field: K,
    value: RegisterFormValues[K],
  ) => void;
};

const bloodTypeOptions: Array<{ value: BloodType; label: string }> = [
  { value: "A+", label: "A+" },
  { value: "A-", label: "A-" },
  { value: "B+", label: "B+" },
  { value: "B-", label: "B-" },
  { value: "AB+", label: "AB+" },
  { value: "AB-", label: "AB-" },
  { value: "O+", label: "O+" },
  { value: "O-", label: "O-" },
  { value: "Unknown", label: "Unknown" },
];

export function DetailedInfoStep({
  values,
  errors,
  onFieldChange,
}: DetailedInfoStepProps) {
  return (
    <section aria-labelledby="detailed-information-title" className="space-y-6">
      <div>
        <h2
          id="detailed-information-title"
          className="text-2xl font-black text-[var(--text-primary)] sm:text-3xl"
        >
          Detailed Information
        </h2>
        <p className="mt-2 max-w-3xl text-base font-medium leading-7 text-[var(--text-secondary)]">
          Add identification, address, and medical profile details.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <RegisterFormInput
          id="nationalId"
          name="nationalId"
          label="National ID / Patient ID"
          placeholder="ID-123456789"
          value={values.nationalId}
          onChange={(event) => onFieldChange("nationalId", event.target.value)}
          error={errors.nationalId}
          required
        />
        <RegisterFormSelect
          id="bloodType"
          name="bloodType"
          label="Blood Type"
          value={values.bloodType}
          onChange={(event) =>
            onFieldChange("bloodType", event.target.value as BloodType)
          }
          options={bloodTypeOptions}
          placeholder="Select blood type"
          error={errors.bloodType}
          required
        />
        <RegisterFormInput
          id="addressLine1"
          name="addressLine1"
          label="Address Line 1"
          placeholder="Street address"
          value={values.addressLine1}
          onChange={(event) =>
            onFieldChange("addressLine1", event.target.value)
          }
          error={errors.addressLine1}
          autoComplete="address-line1"
          required
        />
        <RegisterFormInput
          id="addressLine2"
          name="addressLine2"
          label="Address Line 2"
          placeholder="Apartment, suite, unit, etc."
          value={values.addressLine2}
          onChange={(event) =>
            onFieldChange("addressLine2", event.target.value)
          }
          error={errors.addressLine2}
          autoComplete="address-line2"
        />
        <RegisterFormInput
          id="city"
          name="city"
          label="City"
          value={values.city}
          onChange={(event) => onFieldChange("city", event.target.value)}
          error={errors.city}
          autoComplete="address-level2"
          required
        />
        <RegisterFormInput
          id="state"
          name="state"
          label="State / Province"
          value={values.state}
          onChange={(event) => onFieldChange("state", event.target.value)}
          error={errors.state}
          autoComplete="address-level1"
          required
        />
        <RegisterFormInput
          id="country"
          name="country"
          label="Country"
          value={values.country}
          onChange={(event) => onFieldChange("country", event.target.value)}
          error={errors.country}
          autoComplete="country-name"
          required
        />
        <RegisterFormInput
          id="postalCode"
          name="postalCode"
          label="Postal Code"
          value={values.postalCode}
          onChange={(event) => onFieldChange("postalCode", event.target.value)}
          error={errors.postalCode}
          autoComplete="postal-code"
          required
        />
        <RegisterFormInput
          id="emergencyContactName"
          name="emergencyContactName"
          label="Emergency Contact Name"
          value={values.emergencyContactName}
          onChange={(event) =>
            onFieldChange("emergencyContactName", event.target.value)
          }
          error={errors.emergencyContactName}
          required
        />
        <RegisterFormInput
          id="emergencyContactPhone"
          name="emergencyContactPhone"
          label="Emergency Contact Phone"
          type="tel"
          value={values.emergencyContactPhone}
          onChange={(event) =>
            onFieldChange("emergencyContactPhone", event.target.value)
          }
          error={errors.emergencyContactPhone}
          autoComplete="tel"
          required
        />
      </div>
    </section>
  );
}
