export type FooterModalType =
  | "privacy"
  | "terms"
  | "hipaa"
  | "support"
  | "security";

export interface FooterModalSection {
  title: string;
  body: string;
}

export interface FooterModalContent {
  title: string;
  subtitle: string;
  sections: FooterModalSection[];
}

export type SupportIssueType =
  | "Account Access"
  | "Technical Issue"
  | "Billing"
  | "Security Concern"
  | "Other";

export interface SupportFormValues {
  name: string;
  email: string;
  issueType: "" | SupportIssueType;
  message: string;
}

export type SupportFormErrors = Partial<Record<keyof SupportFormValues, string>>;
