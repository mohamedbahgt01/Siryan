import type { LoginFormData, LoginFormErrors } from "../types/login";

/**
 * Validates login form fields and returns an errors object.
 * Returns an empty object when everything is valid.
 */
export function validateLoginForm(data: LoginFormData): LoginFormErrors {
  const errors: LoginFormErrors = {};

  // Email
  const emailTrimmed = data.email.trim();
  if (!emailTrimmed) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = "Please enter a valid email address.";
  }

  // Password
  if (!data.password) {
    errors.password = "Password is required.";
  } else if (data.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}

/**
 * Simulated login API call.
 * Resolves after a short delay; rejects with a generic error for demo purposes.
 */
export async function simulateLogin(
  data: LoginFormData
): Promise<{ success: boolean }> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Accept any well-formed input for demo
      if (data.email && data.password.length >= 6) {
        resolve({ success: true });
      } else {
        reject(new Error("Invalid credentials. Please try again."));
      }
    }, 1200);
  });
}
