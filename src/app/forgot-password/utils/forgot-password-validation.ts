import type {
  ForgotPasswordFormValues,
  ForgotPasswordFormErrors,
  ForgotPasswordPayload,
} from "../types/forgot-password";

/** Validates an email address (basic RFC-ish check). */
export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/**
 * Validates a phone number.
 * Accepts digits, spaces, dashes, parens, and optional leading +.
 * Requires at least 7 digits total.
 */
export function isValidPhone(value: string): boolean {
  const digitsOnly = value.replace(/\D/g, "");
  return /^\+?[\d\s\-()]+$/.test(value) && digitsOnly.length >= 7;
}

/**
 * Validates the forgot-password form.
 * Returns an empty object when valid.
 */
export function validateForgotPasswordForm(
  data: ForgotPasswordFormValues
): ForgotPasswordFormErrors {
  const errors: ForgotPasswordFormErrors = {};
  const trimmed = data.contact.trim();

  if (!trimmed) {
    errors.contact = "Please enter your email address or phone number.";
  } else if (!isValidEmail(trimmed) && !isValidPhone(trimmed)) {
    errors.contact = "Please enter a valid email address or phone number.";
  }

  return errors;
}

/**
 * Builds a typed payload from the raw contact string,
 * determining whether the input is an email or phone number.
 */
export function buildForgotPasswordPayload(
  data: ForgotPasswordFormValues
): ForgotPasswordPayload {
  const trimmed = data.contact.trim();
  if (isValidEmail(trimmed)) {
    return { type: "email", value: trimmed };
  }
  return { type: "phone", value: trimmed };
}

/**
 * Simulated API call to send a reset code.
 * Resolves after a short delay for demo purposes.
 */
export async function simulateSendResetCode(
  _payload: ForgotPasswordPayload
): Promise<{ success: boolean }> {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 1200);
  });
}
