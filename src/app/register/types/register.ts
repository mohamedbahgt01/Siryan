export type RegisterStep = 1 | 2 | 3;

export type PronounsOption =
  | ""
  | "He/Him"
  | "She/Her"
  | "They/Them"
  | "Prefer not to say";

export type BloodType =
  | ""
  | "A+"
  | "A-"
  | "B+"
  | "B-"
  | "AB+"
  | "AB-"
  | "O+"
  | "O-"
  | "Unknown";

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
  pronouns: PronounsOption;
  nationalId: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  bloodType: BloodType;
  emergencyContactName: string;
  emergencyContactPhone: string;
  password: string;
  confirmPassword: string;
  securityQuestion: SecurityQuestionOption;
  securityAnswer: string;
  acceptedTerms: boolean;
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
  pronouns: PronounsOption;
  nationalId: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  bloodType: BloodType;
  emergencyContact: {
    name: string;
    phone: string;
  };
  password: string;
  securityQuestion: SecurityQuestionOption;
  securityAnswer: string;
  acceptedTerms: boolean;
}
