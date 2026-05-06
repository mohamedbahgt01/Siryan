import type { IconType } from "react-icons";
import {
  HiOutlineArchiveBox,
  HiOutlineBeaker,
  HiOutlineBuildingOffice2,
  HiOutlineCalendarDays,
  HiOutlineChartBar,
  HiOutlineClipboardDocumentCheck,
  HiOutlineClipboardDocumentList,
  HiOutlineCpuChip,
  HiOutlineHeart,
  HiOutlinePresentationChartLine,
  HiOutlineShieldCheck,
  HiOutlineVideoCamera,
} from "react-icons/hi2";

export interface FeatureItem {
  icon: IconType;
  title: string;
  description: string;
  accentClass: string;
}

export interface StepItem {
  icon: IconType;
  step: string;
  title: string;
  description: string;
}

export interface DepartmentItem {
  icon: IconType;
  title: string;
  accentClass: string;
}

export interface TestimonialItem {
  initials: string;
  role: string;
  quote: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const features: FeatureItem[] = [
  {
    icon: HiOutlineCalendarDays,
    title: "Smart Appointment Booking",
    description:
      "Coordinate visits, consultations, and patient queues with clear availability across teams.",
    accentClass: "from-[#D4145A] to-[#FF7AA8]",
  },
  {
    icon: HiOutlineClipboardDocumentList,
    title: "Patient Records",
    description:
      "Keep clinical history, notes, and follow-up details accessible in one secure workspace.",
    accentClass: "from-[#00A6A6] to-[#67E8F9]",
  },
  {
    icon: HiOutlineBeaker,
    title: "Pharmacy Management",
    description:
      "Track prescriptions, medication movement, and dispensing workflows from a connected module.",
    accentClass: "from-[#7C3AED] to-[#C4B5FD]",
  },
  {
    icon: HiOutlineArchiveBox,
    title: "Inventory Tracking",
    description:
      "Monitor supplies, equipment, and department allocations before shortages slow care delivery.",
    accentClass: "from-[#F59E0B] to-[#FCD34D]",
  },
  {
    icon: HiOutlineChartBar,
    title: "Admin Dashboard",
    description:
      "Review operational signals, staff activity, and resource usage from a focused command center.",
    accentClass: "from-[#17283A] to-[#3B82F6]",
  },
  {
    icon: HiOutlineCpuChip,
    title: "AI Assistant",
    description:
      "Support triage, documentation, and routine patient guidance with intelligent assistance.",
    accentClass: "from-[#10B981] to-[#99F6E4]",
  },
];

export const steps: StepItem[] = [
  {
    step: "01",
    icon: HiOutlineCalendarDays,
    title: "Book & Register",
    description:
      "Patients book appointments while teams capture the details needed before arrival.",
  },
  {
    step: "02",
    icon: HiOutlineClipboardDocumentCheck,
    title: "Consult & Document",
    description:
      "Clinicians document care, update records, and keep follow-up instructions connected.",
  },
  {
    step: "03",
    icon: HiOutlineBeaker,
    title: "Manage Pharmacy & Inventory",
    description:
      "Medication, supply, and equipment workflows stay aligned with each department's demand.",
  },
  {
    step: "04",
    icon: HiOutlinePresentationChartLine,
    title: "Track Operations in Real Time",
    description:
      "Administrators monitor capacity, activity, and exceptions as hospital work moves.",
  },
];

export const departments: DepartmentItem[] = [
  {
    icon: HiOutlineHeart,
    title: "Emergency",
    accentClass: "bg-rose-50 text-[#D4145A] dark:bg-rose-950/40 dark:text-rose-300",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Surgery",
    accentClass: "bg-cyan-50 text-[#008B8B] dark:bg-cyan-950/40 dark:text-cyan-300",
  },
  {
    icon: HiOutlinePresentationChartLine,
    title: "ICU",
    accentClass: "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300",
  },
  {
    icon: HiOutlineBeaker,
    title: "Pharmacy",
    accentClass: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
  },
  {
    icon: HiOutlineCpuChip,
    title: "Radiology",
    accentClass: "bg-violet-50 text-violet-600 dark:bg-violet-950/40 dark:text-violet-300",
  },
  {
    icon: HiOutlineBuildingOffice2,
    title: "Administration",
    accentClass: "bg-slate-100 text-[#17283A] dark:bg-slate-800 dark:text-slate-200",
  },
  {
    icon: HiOutlineClipboardDocumentCheck,
    title: "Laboratory",
    accentClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
  },
  {
    icon: HiOutlineVideoCamera,
    title: "Outpatient Clinics",
    accentClass: "bg-pink-50 text-pink-700 dark:bg-pink-950/40 dark:text-pink-300",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    initials: "HA",
    role: "Hospital Administrator",
    quote:
      "Siryan gives our leadership team a clearer daily view of appointments, resources, and operational pressure.",
  },
  {
    initials: "CP",
    role: "Chief Pharmacist",
    quote:
      "Medication and stock workflows are easier to audit, and the pharmacy team can act before shortages become urgent.",
  },
  {
    initials: "CO",
    role: "Clinical Operations Manager",
    quote:
      "The connected workflow helps departments move faster without losing the clinical context behind each patient.",
  },
];

export const faqs: FAQItem[] = [
  {
    question: "Is Siryan suitable for multi-department hospitals?",
    answer:
      "Yes. Siryan is designed to connect clinical, operational, and administrative teams across multiple departments.",
  },
  {
    question: "Can Siryan manage pharmacy and inventory workflows?",
    answer:
      "Yes. It supports pharmacy operations, medication tracking, inventory visibility, and department allocation workflows.",
  },
  {
    question: "Does Siryan support online consultations?",
    answer:
      "Yes. Siryan includes support for virtual consultation workflows alongside in-hospital appointment booking.",
  },
  {
    question: "Can it integrate with existing hospital systems?",
    answer:
      "Siryan is structured to work with existing hospital workflows and can be extended for integrations based on system requirements.",
  },
  {
    question: "Is the platform secure?",
    answer:
      "Security is a core design requirement, with protected access patterns for patient data, clinical records, and operational tools.",
  },
];
