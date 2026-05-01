// ===== Dashboard Types =====
export interface DashboardMetric {
  id: string;
  label: string;
  value: string | number;
  change: number;
  changeLabel: string;
  icon: string;
  trend: "up" | "down" | "neutral";
}

export interface ChartDataPoint {
  month: string;
  patients: number;
  revenue: number;
}

export interface DepartmentLoad {
  id: string;
  name: string;
  load: number;
  capacity: number;
  color: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  user: string;
  userRole: string;
  timestamp: string;
  type: "admission" | "discharge" | "appointment" | "lab" | "pharmacy" | "surgery";
}

export interface CriticalAlert {
  id: string;
  title: string;
  description: string;
  severity: "critical" | "warning" | "info";
  timestamp: string;
  department: string;
}

// ===== Appointment Types =====
export type AppointmentStatus = "confirmed" | "pending" | "cancelled" | "completed" | "no-show";

export interface Appointment {
  id: string;
  patientName: string;
  patientAvatar?: string;
  patientAge: number;
  patientGender: string;
  doctorName: string;
  doctorSpecialty: string;
  department: string;
  date: string;
  time: string;
  duration: string;
  status: AppointmentStatus;
  type: string;
  notes?: string;
}

// ===== Doctor Types =====
export type DoctorStatus = "available" | "in-surgery" | "on-rounds" | "on-leave" | "busy";

export interface Doctor {
  id: string;
  name: string;
  avatar?: string;
  specialty: string;
  department: string;
  status: DoctorStatus;
  patientLoad: number;
  maxPatients: number;
  nextAppointment?: string;
  rating: number;
  experience: string;
  phone: string;
  email: string;
}

// ===== User Types =====
export type UserRole = "admin" | "doctor" | "nurse" | "pharmacist" | "receptionist" | "lab-tech";
export type UserStatus = "active" | "inactive" | "blocked";

export interface User {
  id: string;
  name: string;
  avatar?: string;
  email: string;
  role: UserRole;
  department: string;
  status: UserStatus;
  lastActive: string;
  joinedDate: string;
  phone: string;
}

// ===== Pharmacy Types =====
export interface PharmacyProduct {
  id: string;
  name: string;
  genericName: string;
  category: string;
  manufacturer: string;
  ndcCode: string;
  unitPrice: number;
  stock: number;
  restockThreshold: number;
  dosageForm: string;
  strength: string;
  prescriptionRequired: boolean;
  description: string;
  storageRequirements: string;
  therapeuticAlternatives: string[];
  expiryDate: string;
  batchNumber: string;
  image?: string;
}

export interface CartItem {
  product: PharmacyProduct;
  quantity: number;
}

// ===== Patient Types =====
export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  contact: string;
  email: string;
  admissionDate: string;
  department: string;
  assignedDoctor: string;
  status: "admitted" | "outpatient" | "discharged" | "critical";
}

// ===== Navigation Types =====
export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
}
