/** Types for the forgot-password page */

export interface ForgotPasswordFormValues {
  contact: string;
}

export interface ForgotPasswordFormErrors {
  contact?: string;
  general?: string;
}

export interface ForgotPasswordPayload {
  type: "email" | "phone";
  value: string;
}
