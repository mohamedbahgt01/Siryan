import type {
  PatientAppointment,
  CareTeamDoctor,
  LabResult,
  NextVisit,
  TimelineEvent,
  PrescriptionDetail,
  BookingDoctor,
  TimeSlot,
  BookingStep,
  AIChatMessage,
  AISuggestion,
} from "./patient-types";

// ===== Dashboard Data =====

export const PATIENT_GREETING = {
  name: "Sarah",
  date: "Tuesday, October 24",
  message:
    "Your health overview is looking stable today. You have an upcoming appointment next week.",
};

export const HEALTH_METRICS = {
  heartRate: {
    label: "Resting Heart Rate",
    value: "68",
    unit: "bpm",
    change: "2 bpm",
    changeDirection: "down" as const,
  },
  steps: {
    label: "Daily Steps",
    value: "8,432",
    unit: "/ 10k",
    progress: 84,
  },
};

export const HEART_RATE_BARS = [30, 40, 35, 60, 45, 70, 50, 40];

export const NEXT_VISIT: NextVisit = {
  title: "Annual Physical Checkup",
  doctorName: "Dr. Emily Chen",
  specialty: "General Practice",
  date: "Oct",
  dayNumber: "31",
  month: "OCT",
  timeRange: "10:00 AM - 11:00 AM",
};

export const RECENT_LABS: LabResult[] = [
  {
    id: "1",
    name: "Comprehensive Metabolic Panel",
    description: "All 14 metrics within normal range",
    status: "normal",
    icon: "water_drop",
  },
  {
    id: "2",
    name: "Lipid Panel",
    description: "LDL slightly elevated",
    status: "review",
    icon: "bloodtype",
  },
];

export const CARE_TEAM: CareTeamDoctor[] = [
  {
    id: "1",
    name: "Dr. Emily Chen",
    specialty: "Primary Care",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDhupi2CBsT3nicO7EVh9MuAxsFCuDKJ8iGoicUp4SH_PHBYeKDZDfxud1zvb_YcSUmlTJ-4wVslbHmXjHvEHXMjcPiPGecekPyEhzCt7J_qWkJrtTCzzCdJSyPlLDdBWVAdziOzJRjrarsIuz4kL3SNReqnIlZG5ZW_Qm93LcQHILVsxGLAeGGzVBRQ3r7reWKQWiDJAUouVRXV2_J0XHshIcLTK8TPlDAjtSckyZJeQ2MPkuupevyf_zI2NQ4KJSydmErdU35VOv-",
  },
  {
    id: "2",
    name: "Dr. James Wilson",
    specialty: "Cardiology",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC-OdZH2UBqwmsoJ0AM45tReRf7rm5bqk8m6DEI0TBa5JxoA92UXacNVi4FERe-TZDpLdyPmdGi-7CUz8a2M0Wl7ZX8hhxk6gU9fiEk3JkLj17JBBXBJYrU-UdUu0Qlpum_7oXrvfvJIyEqlmqMdxNdjfy3qqjs_yWv18tUbZKaSbgLLkoWZOYSFZOFGXmp-XtOBDhtkfVNHF1kcdXv2COOIaJLBTr6ypexm84eIszHlocvOvHDBGXHZ4kpVBlK4s-IpcIRjUA8vsQq",
  },
];

// ===== Appointments Data =====

export const PATIENT_APPOINTMENTS: PatientAppointment[] = [
  {
    id: "1",
    doctorName: "Dr. Sarah Jenkins",
    doctorAvatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBqBVvPX2bi_C2x_HWNAtcw10zoSi0cbX-byO0Nla6IOvpjbu1YPyFomOeTBrap_xlM_0cTGxuCiGqqROvd8wkjiGHMNjWuHlFrT8_vRyiE2hkwUm7vsA-F_cveK7EsAkswygd-JB_g1VMpJcjfCHuTS1xN_scihCgqLE6-jalT9PIfRhEvFZUgh6y-5RCEE5oehr5n9vZ1NFjj7ywIK1M8a8tlh4ALmFEDb6prJJnyamehuyj6Tb3ZiPHac5jK7w33UBGk4GYQiriW",
    specialty: "Cardiology",
    specialtyBadge: "CARDIOLOGY",
    description: "Routine Heart Checkup & ECG Review",
    date: "Oct 24, 2023",
    time: "09:30 AM",
    type: "in-person",
    location: "Room 302",
    status: "upcoming",
  },
  {
    id: "2",
    doctorName: "Dr. Michael Chen",
    doctorInitials: "MC",
    specialty: "General Practice",
    specialtyBadge: "GENERAL PRACTICE",
    description: "Annual Physical Examination Follow-up",
    date: "Oct 26, 2023",
    time: "02:15 PM",
    type: "virtual",
    status: "upcoming",
  },
];

// ===== Hospital Booking Data =====

export const BOOKING_STEPS: BookingStep[] = [
  { label: "Service", status: "done" },
  { label: "Doctor", status: "done" },
  { label: "Date & Time", status: "current" },
  { label: "Confirm", status: "pending" },
];

export const SELECTED_DOCTOR: BookingDoctor = {
  id: "1",
  name: "Dr. Sarah Jenkins",
  specialty: "Cardiology",
  specialtyLabel: "Senior Cardiologist",
  rating: 4.9,
  reviewCount: 124,
  description: "",
  avatar:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBLQ1pty85fwnxAgDF_CbyLPWU8pS_fW4TcVplon9dZ55nsCtiRLpphKn_kC59Ats640qMje7mAynXANGun55hzKCIL4EQFyC6XNHBdV4CXSbpqXGFmQjpeePLRCCVmHwmudrrsS5bywra74h6Q3hmW8cAEinIlNKWHHy7XirlbRNNCNgr9-P2RLLQZyhCBQv2D3SXhhvCuZXBENH_HdD-LKpJrCnZDS65P_28raSyKo0iE-_lsu8Vzy0X_8dzqkdk8tSKWdnNo3P_q",
  tags: [],
  location: "Heart Center, Building A, Floor 3",
  fee: "$150",
  availableSlots: [],
};

export const MORNING_SLOTS: TimeSlot[] = [
  { time: "09:00 AM", available: true },
  { time: "09:30 AM", available: true },
  { time: "10:00 AM", available: true, selected: true },
  { time: "10:30 AM", available: false },
  { time: "11:00 AM", available: true },
];

export const AFTERNOON_SLOTS: TimeSlot[] = [
  { time: "01:00 PM", available: true },
  { time: "01:30 PM", available: true },
  { time: "02:00 PM", available: true },
  { time: "02:30 PM", available: false },
  { time: "03:00 PM", available: true },
];

export const CALENDAR_DAYS = [
  { day: 1, available: false },
  { day: 2, available: false },
  { day: 3, available: false },
  { day: 4, available: false },
  { day: 5, available: false },
  { day: 6, available: false },
  { day: 7, available: false },
  { day: 8, available: false },
  { day: 9, available: false },
  { day: 10, available: false },
  { day: 11, available: false },
  { day: 12, available: false },
  { day: 13, available: true },
  { day: 14, available: true },
  { day: 15, available: true, dot: true },
  { day: 16, available: true, dot: true },
  { day: 17, available: true, dot: true },
  { day: 18, available: true, selected: true },
  { day: 19, available: true, dot: true },
  { day: 20, available: true, dot: true },
  { day: 21, available: true, dot: true },
];

// ===== Online Booking Data =====

export const ONLINE_SPECIALTIES = [
  "All Specialties",
  "Cardiology",
  "Pediatrics",
  "Neurology",
  "General Practice",
  "Dermatology",
];

export const ONLINE_DOCTORS: BookingDoctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Jenkins",
    specialty: "Cardiology",
    specialtyLabel: "Cardiology Specialist",
    rating: 4.9,
    reviewCount: 124,
    description:
      "Board-certified cardiologist with 15 years of experience specializing in preventive cardiology and echocardiography.",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDvo9JGfVjEMGfxbDkaCZ70Tm91n4GpSn2JXKd_0Jc6SN5wEYmzPxSoojRyQdJg7WH6Jo_FkKK11gtiZpWqQA-V_ysoRmONWBhb7dzMkIOkrASrJD1P7rFoELxgHQW4zKO-DIPwI9PDVR5IA1TrQCl1QtzX3Hbmmc1B76LlxBCYQSbMpG6NhML9UjYJ8QOQW2xEu8wiR5EYJneIOW6J1Wx18h8i6kR6E_-PNn43GawtUNqxP64k7nrabYBgsPSXb2W_yxwMr_-YYtFY",
    tags: ["Adults", "English, Spanish"],
    availableSlots: ["Today, 2:00 PM", "Today, 4:30 PM", "Tomorrow, 9:00 AM"],
  },
  {
    id: "2",
    name: "Dr. Marcus Chen",
    specialty: "Neurology",
    specialtyLabel: "Neurology",
    rating: 4.8,
    reviewCount: 89,
    description:
      "Expert in treating complex neurological disorders, migraines, and performing advanced neuro-diagnostics.",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBTyyuY_YKJxP0fdKFA_AnM-oqdgzlIt7yoFlf0jT-D_RHIJBEr_vcPFnqASypoEbXW4pIQlvkd7sxHyC_fn8a697h_nrqSpmveZHjkSi4lKNlP4h_wWYyAA8m80agWKU960YUZQFbCeIAQoNOezuq5csppTmLIXOsYtAinAecOiGifI1wLQnaDdckBDtPK4H7nqbp6OAZlj6BJ1kDhYoSm6-NVTByNiHnVBdzHlX8YJilKqwISZbXontVODpDPAITKVMxMfiQMQn47",
    tags: ["Adults & Seniors", "English, Mandarin"],
    availableSlots: [
      "Tomorrow, 10:15 AM",
      "Tomorrow, 1:00 PM",
      "Wed, 9:30 AM",
    ],
  },
];

// ===== Medical History Data =====

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "1",
    title: "Comprehensive Metabolic Panel",
    category: "Lab Results",
    provider: "Quest Diagnostics",
    date: "Oct 24, 2023",
    time: "09:15 AM",
    icon: "science",
    iconBg: "bg-m3-primary/10",
    iconColor: "text-m3-primary",
    badges: [
      { label: "Normal", icon: "check_circle", variant: "success" },
      { label: "2 Attachments", icon: "attachment", variant: "info" },
    ],
  },
  {
    id: "2",
    title: "Lisinopril Prescription Renewal",
    category: "Medication",
    provider: "Dr. Robert Chen",
    date: "Sep 12, 2023",
    time: "14:30 PM",
    description:
      "Patient reported good tolerance. BP readings at home average 125/82. Renewed for 6 months.",
    icon: "prescriptions",
    iconBg: "bg-m3-primary/20",
    iconColor: "text-m3-primary",
    badges: [{ label: "Active", icon: "medication", variant: "active" }],
    isActive: true,
  },
  {
    id: "3",
    title: "Annual Cardiology Consult",
    category: "Visit",
    provider: "Dr. Amanda Torres",
    date: "Aug 05, 2023",
    time: "10:00 AM",
    icon: "monitor_heart",
    iconBg: "bg-m3-tertiary/10",
    iconColor: "text-m3-tertiary",
    badges: [{ label: "Clinic Notes", icon: "note", variant: "warning" }],
  },
];

export const PRESCRIPTION_DETAIL: PrescriptionDetail = {
  name: "Lisinopril",
  form: "10mg Tablet, Oral",
  status: "Active Prescription",
  dosage: "1 Tablet",
  frequency: "Once Daily",
  quantity: "90 Tablets",
  refills: "2 Remaining",
  instructions:
    "Take one tablet by mouth daily in the morning. May be taken with or without food. Monitor blood pressure weekly.",
  provider: {
    name: "Dr. Robert Chen, MD",
    specialty: "Cardiology",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBO9RJ_-NOUUnXaXB3QEM6odIi-8ouGmW7As5ZopHuLV-ESv3uWp4EzWDfq6IYkEtAqevintDqID0tXtVgdqot9bUiPXuZ2Tn1vykJmY-LOUZDJrotmvvrQDA04mcaeN06t-uDocpbuA_0voqRn-eJO5Ks63AgpL93yl7m4QJmCiHEEIB1JawVOTw1nr0nYUI9nN1pHfYsKl_SRBZdu1knnAKRZT6Jv4X4ZWKc4S6uhD6xGWnyIfAO5gCihdXg_xyvjJPqeKd0M4wWa",
  },
};

export const BP_TREND_BARS = [60, 65, 55, 50, 45, 48];

// ===== AI Assistant Data =====

export const AI_SUGGESTIONS: AISuggestion[] = [
  {
    icon: "monitoring",
    iconColor: "text-m3-primary",
    borderColor: "border-l-m3-primary",
    title: "Check vital trends",
    description: "Analyze recent vitals for Room 302",
  },
  {
    icon: "science",
    iconColor: "text-m3-secondary",
    borderColor: "border-l-m3-secondary",
    title: "Last test results",
    description: "Summarize lab work for Patient ID #892",
  },
  {
    icon: "prescriptions",
    iconColor: "text-m3-tertiary",
    borderColor: "border-l-m3-tertiary",
    title: "Medication review",
    description: "Check interactions for prescribed meds",
  },
  {
    icon: "summarize",
    iconColor: "text-m3-outline",
    borderColor: "border-l-m3-outline",
    title: "Discharge summary",
    description: "Draft discharge notes for J. Doe",
  },
];

export const AI_MESSAGES: AIChatMessage[] = [
  {
    id: "1",
    role: "user",
    content:
      "Can you summarize the recent lab results for Sarah Jenkins (ID: 44521)? Specifically looking at her lipid panel.",
    timestamp: "10:24 AM",
  },
  {
    id: "2",
    role: "assistant",
    content:
      "Certainly, Dr. Smith. Here is the summary for Sarah Jenkins' recent lipid panel drawn on Oct 24th:",
    timestamp: "10:24 AM",
    labResults: {
      title: "Lipid Panel Results",
      metrics: [
        { label: "Total Cholesterol", value: "190", unit: "mg/dL" },
        {
          label: "LDL",
          value: "120",
          unit: "mg/dL",
          status: "elevated",
        },
        { label: "HDL", value: "55", unit: "mg/dL" },
        { label: "Triglycerides", value: "140", unit: "mg/dL" },
      ],
    },
  },
];

// ===== Navigation =====

export const PATIENT_NAV_ITEMS = [
  { label: "Dashboard", href: "/patient/dashboard", icon: "dashboard" },
  { label: "Appointments", href: "/patient/appointments", icon: "calendar_today" },
  { label: "Medical Records", href: "/patient/medical-records", icon: "history_edu" },
  { label: "Health Analytics", href: "/patient/health-analytics", icon: "query_stats" },
  { label: "AI Assistant", href: "/patient/ai-assistant", icon: "smart_toy" },
  { label: "Settings", href: "/patient/settings", icon: "settings" },
];
