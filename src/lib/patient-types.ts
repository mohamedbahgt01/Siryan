// ===== Patient Portal Types =====

export type PatientAppointmentStatus = "upcoming" | "completed" | "cancelled";
export type AppointmentType = "in-person" | "virtual";

export interface PatientAppointment {
  id: string;
  doctorName: string;
  doctorAvatar?: string;
  doctorInitials?: string;
  specialty: string;
  specialtyBadge: string;
  description: string;
  date: string;
  time: string;
  type: AppointmentType;
  location?: string;
  status: PatientAppointmentStatus;
}

export interface CareTeamDoctor {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
}

export interface LabResult {
  id: string;
  name: string;
  description: string;
  status: "normal" | "review" | "critical";
  icon: string;
}

export interface HealthMetric {
  label: string;
  value: string;
  unit: string;
  change?: string;
  changeDirection?: "up" | "down";
}

export interface NextVisit {
  title: string;
  doctorName: string;
  specialty: string;
  date: string;
  dayNumber: string;
  month: string;
  timeRange: string;
}

// ===== Medical History =====

export interface TimelineEvent {
  id: string;
  title: string;
  category: string;
  provider: string;
  date: string;
  time: string;
  description?: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  badges: TimelineBadge[];
  isActive?: boolean;
}

export interface TimelineBadge {
  label: string;
  icon?: string;
  variant: "success" | "info" | "warning" | "active";
}

export interface PrescriptionDetail {
  name: string;
  form: string;
  status: string;
  dosage: string;
  frequency: string;
  quantity: string;
  refills: string;
  instructions: string;
  provider: {
    name: string;
    specialty: string;
    avatar: string;
  };
}

// ===== Booking =====

export interface BookingDoctor {
  id: string;
  name: string;
  specialty: string;
  specialtyLabel: string;
  rating: number;
  reviewCount: number;
  description: string;
  avatar: string;
  tags: string[];
  location?: string;
  fee?: string;
  availableSlots: string[];
}

export interface TimeSlot {
  time: string;
  available: boolean;
  selected?: boolean;
}

export interface BookingStep {
  label: string;
  status: "done" | "current" | "pending";
}

// ===== AI Assistant =====

export interface AIChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  labResults?: AILabResult;
}

export interface AILabResult {
  title: string;
  metrics: AILabMetric[];
}

export interface AILabMetric {
  label: string;
  value: string;
  unit: string;
  status?: "normal" | "elevated" | "low";
}

export interface AISuggestion {
  icon: string;
  iconColor: string;
  borderColor: string;
  title: string;
  description: string;
}

// ===== Auth =====

export type UserRoleType = "admin" | "doctor" | "patient" | "nurse" | "pharmacist" | "receptionist" | "lab-tech";
