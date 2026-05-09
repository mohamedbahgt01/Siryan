"use client";

import { FormEvent, useState } from "react";
import { supportIssueTypes } from "@/data/footer-modal-data";
import type { SupportFormErrors, SupportFormValues } from "@/types/footer-modal";

const initialValues: SupportFormValues = {
  name: "",
  email: "",
  issueType: "",
  message: "",
};

function validate(values: SupportFormValues): SupportFormErrors {
  const errors: SupportFormErrors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!emailPattern.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.issueType) {
    errors.issueType = "Issue type is required.";
  }

  if (!values.message.trim()) {
    errors.message = "Message is required.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return errors;
}

export function SupportContactForm() {
  const [values, setValues] = useState<SupportFormValues>(initialValues);
  const [errors, setErrors] = useState<SupportFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  function updateValue<Field extends keyof SupportFormValues>(
    field: Field,
    value: SupportFormValues[Field]
  ) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSuccess(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setValues(initialValues);
    }, 800);
  }

  return (
    <div className="mt-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 dark:border-white/10 dark:bg-white/[0.04]">
      <h3 className="text-lg font-black text-[var(--text-primary)] ">
        Send a support request
      </h3>
      <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)] text-[var(--text-secondary)]">
        Share the issue details and the Siryan team will review your request.
      </p>

      {success ? (
        <div
          className="mt-5 rounded-2xl border border-[#059669]/30 bg-[#059669]/8 p-4 text-sm font-bold text-[#059669] dark:border-[#059669]/30 dark:bg-[#059669]/10 dark:text-[#34D399]"
          role="status"
        >
          Your support request has been submitted successfully.
        </div>
      ) : null}

      <form className="mt-5 space-y-4" onSubmit={handleSubmit} noValidate>
        <FormField label="Name" error={errors.name} htmlFor="support-name">
          <input
            id="support-name"
            value={values.name}
            onChange={(event) => updateValue("name", event.target.value)}
            className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/10 dark:border-white/10 dark:bg-slate-950 "
          />
        </FormField>

        <FormField label="Email" error={errors.email} htmlFor="support-email">
          <input
            id="support-email"
            type="email"
            value={values.email}
            onChange={(event) => updateValue("email", event.target.value)}
            className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/10 dark:border-white/10 dark:bg-slate-950 "
          />
        </FormField>

        <FormField
          label="Issue Type"
          error={errors.issueType}
          htmlFor="support-issue-type"
        >
          <select
            id="support-issue-type"
            value={values.issueType}
            onChange={(event) =>
              updateValue(
                "issueType",
                event.target.value as SupportFormValues["issueType"]
              )
            }
            className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/10 dark:border-white/10 dark:bg-slate-950 "
          >
            <option value="">Select issue type</option>
            {supportIssueTypes.map((issueType) => (
              <option key={issueType} value={issueType}>
                {issueType}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="Message"
          error={errors.message}
          htmlFor="support-message"
        >
          <textarea
            id="support-message"
            value={values.message}
            onChange={(event) => updateValue("message", event.target.value)}
            rows={4}
            className="mt-2 w-full resize-none rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent)]/10 dark:border-white/10 dark:bg-slate-950 "
          />
        </FormField>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center rounded-2xl bg-[var(--accent)] px-5 py-3 text-sm font-black text-white shadow-[0_16px_36px_rgba(212,20,90,0.25)] transition hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? "Submitting..." : "Submit Request"}
        </button>
      </form>
    </div>
  );
}

function FormField({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-sm font-black text-[var(--text-primary)] ">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-2 text-sm font-semibold text-[var(--accent)]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
