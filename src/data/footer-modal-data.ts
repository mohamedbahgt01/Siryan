import type {
  FooterModalContent,
  FooterModalType,
  SupportIssueType,
} from "@/types/footer-modal";

export const footerModalContent: Record<
  Exclude<FooterModalType, "support">,
  FooterModalContent
> = {
  privacy: {
    title: "Privacy Policy",
    subtitle: "How Siryan protects patient, clinical, and operational data.",
    sections: [
      {
        title: "Data We Collect",
        body: "Siryan may collect account details, hospital role information, appointment data, operational records, and support messages needed to provide the platform experience.",
      },
      {
        title: "How We Use Data",
        body: "We use data for account access, scheduling, clinical operations, security monitoring, customer support, and responsible platform improvement.",
      },
      {
        title: "Data Protection",
        body: "Siryan is designed around safeguards such as encryption, access controls, audit logs, and secure storage practices.",
      },
      {
        title: "Your Rights",
        body: "Where applicable, users may request access, correction, or deletion of their information according to organization policy and legal requirements.",
      },
      {
        title: "Contact",
        body: "For privacy-related requests, please open Contact Support and include the details needed for our team to review your request.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    subtitle: "The rules for using the Siryan Healthcare platform.",
    sections: [
      {
        title: "Platform Use",
        body: "Siryan is intended for healthcare operations, scheduling, clinical coordination, and administrative workflows.",
      },
      {
        title: "User Responsibilities",
        body: "Users must keep credentials secure, enter accurate information, and follow hospital policies while using the platform.",
      },
      {
        title: "Acceptable Use",
        body: "Users may not misuse the platform, attempt unauthorized access, scrape data, or disrupt service availability.",
      },
      {
        title: "Availability",
        body: "Platform availability may vary due to maintenance, updates, infrastructure issues, or operational requirements.",
      },
      {
        title: "Changes to Terms",
        body: "These terms may be updated from time to time, and continued use of Siryan means acceptance of the updated terms.",
      },
    ],
  },
  hipaa: {
    title: "HIPAA Compliance",
    subtitle: "Our approach to healthcare privacy, compliance, and secure operations.",
    sections: [
      {
        title: "Compliance Mindset",
        body: "Siryan is designed with healthcare privacy and secure data workflows in mind.",
      },
      {
        title: "Protected Health Information",
        body: "Protected Health Information should only be accessed by authorized users for legitimate clinical or operational purposes.",
      },
      {
        title: "Security Measures",
        body: "Siryan supports secure workflows through access controls, encryption, audit trails, role-based permissions, and secure session handling.",
      },
      {
        title: "Hospital Responsibility",
        body: "Hospitals and organizations are responsible for configuring roles, permissions, and workflows according to internal compliance requirements.",
      },
      {
        title: "Disclaimer",
        body: "This information is general product information and is not legal advice. Organizations should consult qualified counsel for compliance guidance.",
      },
    ],
  },
  security: {
    title: "Security",
    subtitle: "How Siryan keeps healthcare operations secure.",
    sections: [
      {
        title: "Secure Authentication",
        body: "Siryan supports protected login flows, strong password expectations, and session security for platform access.",
      },
      {
        title: "Role-Based Access",
        body: "Users only see the modules and data they are authorized to access based on their assigned role and permissions.",
      },
      {
        title: "Encryption",
        body: "Data is protected in transit and at rest where applicable using modern security practices.",
      },
      {
        title: "Monitoring & Audit Logs",
        body: "Important actions can be tracked to support operational accountability and incident review.",
      },
      {
        title: "Best Practices",
        body: "Users should never share passwords, should use strong credentials, and should report suspicious activity promptly.",
      },
    ],
  },
};

export const supportIssueTypes: SupportIssueType[] = [
  "Account Access",
  "Technical Issue",
  "Billing",
  "Security Concern",
  "Other",
];
