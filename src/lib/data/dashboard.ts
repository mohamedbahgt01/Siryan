import type { DashboardMetric, ChartDataPoint, DepartmentLoad, ActivityLog, CriticalAlert } from "../types";

export const dashboardMetrics: DashboardMetric[] = [
  {
    id: "total-patients",
    label: "Total Patients",
    value: "2,847",
    change: 12.5,
    changeLabel: "vs last month",
    icon: "Users",
    trend: "up",
  },
  {
    id: "bed-occupancy",
    label: "Bed Occupancy",
    value: "78%",
    change: -3.2,
    changeLabel: "vs last week",
    icon: "Bed",
    trend: "down",
  },
  {
    id: "revenue",
    label: "Monthly Revenue",
    value: "$1.2M",
    change: 8.7,
    changeLabel: "vs last month",
    icon: "DollarSign",
    trend: "up",
  },
  {
    id: "staff-on-duty",
    label: "Staff on Duty",
    value: "142",
    change: 0,
    changeLabel: "full capacity",
    icon: "Stethoscope",
    trend: "neutral",
  },
];

export const patientVolumeData: ChartDataPoint[] = [
  { month: "Jan", patients: 1200, revenue: 820000 },
  { month: "Feb", patients: 1350, revenue: 910000 },
  { month: "Mar", patients: 1100, revenue: 780000 },
  { month: "Apr", patients: 1480, revenue: 1020000 },
  { month: "May", patients: 1600, revenue: 1150000 },
  { month: "Jun", patients: 1420, revenue: 980000 },
  { month: "Jul", patients: 1550, revenue: 1080000 },
  { month: "Aug", patients: 1700, revenue: 1200000 },
  { month: "Sep", patients: 1650, revenue: 1180000 },
  { month: "Oct", patients: 1800, revenue: 1300000 },
  { month: "Nov", patients: 1750, revenue: 1250000 },
  { month: "Dec", patients: 1900, revenue: 1400000 },
];

export const departmentLoads: DepartmentLoad[] = [
  { id: "cardiology", name: "Cardiology", load: 85, capacity: 100, color: "#006565" },
  { id: "neurology", name: "Neurology", load: 72, capacity: 100, color: "#0891b2" },
  { id: "orthopedics", name: "Orthopedics", load: 68, capacity: 100, color: "#059669" },
  { id: "pediatrics", name: "Pediatrics", load: 91, capacity: 100, color: "#d97706" },
  { id: "oncology", name: "Oncology", load: 54, capacity: 100, color: "#7c3aed" },
  { id: "emergency", name: "Emergency", load: 96, capacity: 100, color: "#dc2626" },
  { id: "radiology", name: "Radiology", load: 43, capacity: 100, color: "#2563eb" },
  { id: "dermatology", name: "Dermatology", load: 37, capacity: 100, color: "#ec4899" },
];

export const recentActivity: ActivityLog[] = [
  {
    id: "act-1",
    action: "Patient John Doe admitted to ICU",
    user: "Dr. Sarah Chen",
    userRole: "Cardiologist",
    timestamp: "2 min ago",
    type: "admission",
  },
  {
    id: "act-2",
    action: "Lab results for Mary Smith uploaded",
    user: "Tech. James Wilson",
    userRole: "Lab Technician",
    timestamp: "15 min ago",
    type: "lab",
  },
  {
    id: "act-3",
    action: "Surgery completed — Knee Replacement",
    user: "Dr. Michael Brooks",
    userRole: "Orthopedic Surgeon",
    timestamp: "42 min ago",
    type: "surgery",
  },
  {
    id: "act-4",
    action: "Prescription filled for David Lee",
    user: "Pharm. Emily Rivera",
    userRole: "Pharmacist",
    timestamp: "1 hour ago",
    type: "pharmacy",
  },
  {
    id: "act-5",
    action: "Patient Anna Park discharged",
    user: "Nurse Lisa Chang",
    userRole: "Head Nurse",
    timestamp: "1.5 hours ago",
    type: "discharge",
  },
  {
    id: "act-6",
    action: "Follow-up appointment scheduled",
    user: "Receptionist Tom Harris",
    userRole: "Reception",
    timestamp: "2 hours ago",
    type: "appointment",
  },
];

export const criticalAlerts: CriticalAlert[] = [
  {
    id: "alert-1",
    title: "ICU Bed Shortage",
    description: "Only 2 ICU beds remaining. Consider early discharge evaluations.",
    severity: "critical",
    timestamp: "10 min ago",
    department: "Critical Care",
  },
  {
    id: "alert-2",
    title: "Blood Bank Low Stock",
    description: "O-negative blood supply below threshold. Urgent replenishment needed.",
    severity: "critical",
    timestamp: "25 min ago",
    department: "Blood Bank",
  },
  {
    id: "alert-3",
    title: "Equipment Maintenance Due",
    description: "MRI Machine #2 scheduled maintenance overdue by 3 days.",
    severity: "warning",
    timestamp: "1 hour ago",
    department: "Radiology",
  },
  {
    id: "alert-4",
    title: "Staff Shortage — Night Shift",
    description: "Emergency dept. night shift understaffed by 2 nurses.",
    severity: "warning",
    timestamp: "2 hours ago",
    department: "Emergency",
  },
];
