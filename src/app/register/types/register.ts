
export type SecurityQuestionOption =
  | ""
  | "What was the name of your first school?"
  | "What city were you born in?"
  | "What was your first pet's name?"
  | "What is your mother's maiden name?";

export interface RegisterFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
}

export type RegisterFormErrors = Partial<
  Record<keyof RegisterFormValues, string>
>;

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
 }
