import type { LoginFormData, LoginFormErrors } from "../types/login";
import type { UserRoleType } from "@/lib/patient-types";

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
 * Detect the user role from the email address for demo purposes.
 * Emails containing "patient" map to the patient role.
 * All other valid emails default to "admin".
 */
function detectRole(email: string): UserRoleType {
  const lower = email.toLowerCase();
  if (lower.includes("patient")) return "patient";
  if (lower.includes("doctor") || lower.includes("dr.")) return "doctor";
  return "admin";
}

/**
 * Returns the dashboard path for a given role.
 */
export function getDashboardForRole(role: UserRoleType): string {
  switch (role) {
    case "patient":
      return "/patient/dashboard";
    case "doctor":
      return "/Admin/Dashboard";
    default:
      return "/Admin/Dashboard";
  }
}

/**
 * Simulated login API call.
 * Resolves with role information after a short delay.
 */
export async function simulateLogin(
  data: LoginFormData
): Promise<{ success: boolean; role: UserRoleType }> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Accept any well-formed input for demo
      if (data.email && data.password.length >= 6) {
        const role = detectRole(data.email);
        resolve({ success: true, role });
      } else {
        reject(new Error("Invalid credentials. Please try again."));
      }
    }, 1200);
  });
}

