// ─── Types ───
export type OrderStatus = "Pending" | "Processing" | "Ready" | "Dispensed" | "Cancelled";
export type StockAction = "add" | "remove" | "set";
export type MedForm = "Tablet" | "Capsule" | "Liquid" | "Injection";

export interface PharmProduct {
  id: string;
  name: string;
  genericName: string;
  category: string;
  form: MedForm;
  dosage: string;
  description: string;
  price: number;
  stock: number;
  minThreshold: number;
  rxRequired: boolean;
  active: boolean;
  lastUpdated: string;
  stockHistory: { date: string; stock: number }[];
}

export interface OrderMedication {
  name: string;
  dosage: string;
  form: string;
  qty: number;
  unitPrice: number;
}

export interface StatusHistoryEntry {
  status: OrderStatus;
  timestamp: string;
  actor: string;
}

export interface PharmOrder {
  id: string;
  patient: { name: string; dob: string; insurance: string; allergies: string[] };
  doctor: string;
  rxNumber: string;
  date: string;
  medications: OrderMedication[];
  total: number;
  paymentStatus: "Paid" | "Pending" | "Insurance";
  status: OrderStatus;
  statusHistory: StatusHistoryEntry[];
  specialInstructions?: string;
}

// ─── Categories ───
export const CATEGORIES = [
  "All", "Antibiotics", "Cardiovascular", "Antidiabetic",
  "Pain Relief", "Gastrointestinal", "Respiratory", "Allergy", "Dermatology",
] as const;

export const STOCK_REASONS = [
  "New Shipment Received", "Expired/Damaged Removal",
  "Inventory Correction", "Return to Supplier", "Other",
] as const;

// ─── Status helpers ───
export const STATUS_COLORS: Record<OrderStatus, { bg: string; text: string }> = {
  Pending: { bg: "bg-amber-100", text: "text-amber-700" },
  Processing: { bg: "bg-blue-100", text: "text-blue-700" },
  Ready: { bg: "bg-purple-100", text: "text-purple-700" },
  Dispensed: { bg: "bg-emerald-100", text: "text-emerald-700" },
  Cancelled: { bg: "bg-red-100", text: "text-red-700" },
};

export const NEXT_STATUS: Record<OrderStatus, OrderStatus | null> = {
  Pending: "Processing",
  Processing: "Ready",
  Ready: "Dispensed",
  Dispensed: null,
  Cancelled: null,
};

export function getStockStatus(stock: number, threshold: number) {
  if (stock === 0) return { label: "Out of Stock", color: "bg-gray-100 text-gray-600" };
  if (stock < threshold) return { label: "Low Stock", color: "bg-red-100 text-red-700" };
  if (stock <= threshold + 10) return { label: "Warning", color: "bg-amber-100 text-amber-700" };
  return { label: "In Stock", color: "bg-emerald-100 text-emerald-700" };
}

// ─── Initial Products ───
export const initialProducts: PharmProduct[] = [
  {
    id: "PRD-001", name: "Amoxicillin", genericName: "Amoxicillin Trihydrate",
    category: "Antibiotics", form: "Capsule", dosage: "500mg",
    description: "Broad-spectrum antibiotic used to treat various bacterial infections including respiratory tract, ear, nose, and urinary tract infections.",
    price: 12.99, stock: 12, minThreshold: 50, rxRequired: true, active: true,
    lastUpdated: "2026-05-10",
    stockHistory: [
      { date: "May 4", stock: 80 }, { date: "May 5", stock: 65 }, { date: "May 6", stock: 50 },
      { date: "May 7", stock: 42 }, { date: "May 8", stock: 30 }, { date: "May 9", stock: 20 }, { date: "May 10", stock: 12 },
    ],
  },
  {
    id: "PRD-002", name: "Lisinopril", genericName: "Lisinopril Dihydrate",
    category: "Cardiovascular", form: "Tablet", dosage: "10mg",
    description: "ACE inhibitor used to treat high blood pressure and heart failure. Helps relax blood vessels.",
    price: 8.50, stock: 8, minThreshold: 30, rxRequired: true, active: true,
    lastUpdated: "2026-05-10",
    stockHistory: [
      { date: "May 4", stock: 45 }, { date: "May 5", stock: 38 }, { date: "May 6", stock: 30 },
      { date: "May 7", stock: 22 }, { date: "May 8", stock: 18 }, { date: "May 9", stock: 12 }, { date: "May 10", stock: 8 },
    ],
  },
  {
    id: "PRD-003", name: "Metformin HCl", genericName: "Metformin Hydrochloride",
    category: "Antidiabetic", form: "Tablet", dosage: "500mg",
    description: "First-line medication for type 2 diabetes. Helps control blood sugar levels by improving insulin sensitivity.",
    price: 6.75, stock: 580, minThreshold: 100, rxRequired: true, active: true,
    lastUpdated: "2026-05-09",
    stockHistory: [
      { date: "May 4", stock: 620 }, { date: "May 5", stock: 610 }, { date: "May 6", stock: 605 },
      { date: "May 7", stock: 598 }, { date: "May 8", stock: 592 }, { date: "May 9", stock: 580 }, { date: "May 10", stock: 580 },
    ],
  },
  {
    id: "PRD-004", name: "Ibuprofen", genericName: "Ibuprofen",
    category: "Pain Relief", form: "Tablet", dosage: "200mg",
    description: "Nonsteroidal anti-inflammatory drug (NSAID) used for pain relief, fever reduction, and anti-inflammation.",
    price: 4.99, stock: 890, minThreshold: 100, rxRequired: false, active: true,
    lastUpdated: "2026-05-09",
    stockHistory: [
      { date: "May 4", stock: 920 }, { date: "May 5", stock: 915 }, { date: "May 6", stock: 910 },
      { date: "May 7", stock: 905 }, { date: "May 8", stock: 900 }, { date: "May 9", stock: 890 }, { date: "May 10", stock: 890 },
    ],
  },
  {
    id: "PRD-005", name: "Omeprazole", genericName: "Omeprazole Magnesium",
    category: "Gastrointestinal", form: "Capsule", dosage: "20mg",
    description: "Proton pump inhibitor that reduces stomach acid production. Used for GERD and stomach ulcers.",
    price: 15.25, stock: 3, minThreshold: 50, rxRequired: true, active: true,
    lastUpdated: "2026-05-10",
    stockHistory: [
      { date: "May 4", stock: 35 }, { date: "May 5", stock: 28 }, { date: "May 6", stock: 20 },
      { date: "May 7", stock: 15 }, { date: "May 8", stock: 10 }, { date: "May 9", stock: 6 }, { date: "May 10", stock: 3 },
    ],
  },
  {
    id: "PRD-006", name: "Atorvastatin", genericName: "Atorvastatin Calcium",
    category: "Cardiovascular", form: "Tablet", dosage: "20mg",
    description: "Statin medication used to lower cholesterol and reduce risk of cardiovascular disease.",
    price: 11.50, stock: 45, minThreshold: 50, rxRequired: true, active: true,
    lastUpdated: "2026-05-10",
    stockHistory: [
      { date: "May 4", stock: 78 }, { date: "May 5", stock: 72 }, { date: "May 6", stock: 65 },
      { date: "May 7", stock: 58 }, { date: "May 8", stock: 55 }, { date: "May 9", stock: 50 }, { date: "May 10", stock: 45 },
    ],
  },
  {
    id: "PRD-007", name: "Amoxicillin", genericName: "Amoxicillin Trihydrate",
    category: "Antibiotics", form: "Capsule", dosage: "250mg",
    description: "Lower dose broad-spectrum antibiotic for mild to moderate bacterial infections.",
    price: 9.99, stock: 200, minThreshold: 75, rxRequired: true, active: true,
    lastUpdated: "2026-05-08",
    stockHistory: [
      { date: "May 4", stock: 220 }, { date: "May 5", stock: 218 }, { date: "May 6", stock: 215 },
      { date: "May 7", stock: 210 }, { date: "May 8", stock: 200 }, { date: "May 9", stock: 200 }, { date: "May 10", stock: 200 },
    ],
  },
  {
    id: "PRD-008", name: "Aspirin", genericName: "Acetylsalicylic Acid",
    category: "Cardiovascular", form: "Tablet", dosage: "81mg",
    description: "Low-dose aspirin used for cardiovascular protection and blood thinning.",
    price: 3.99, stock: 0, minThreshold: 100, rxRequired: false, active: true,
    lastUpdated: "2026-05-07",
    stockHistory: [
      { date: "May 4", stock: 18 }, { date: "May 5", stock: 12 }, { date: "May 6", stock: 8 },
      { date: "May 7", stock: 0 }, { date: "May 8", stock: 0 }, { date: "May 9", stock: 0 }, { date: "May 10", stock: 0 },
    ],
  },
];

// ─── Initial Orders ───
export const initialOrders: PharmOrder[] = [
  {
    id: "ORD-001",
    patient: { name: "Sarah Johnson", dob: "1985-03-15", insurance: "BlueCross PPO", allergies: ["Penicillin"] },
    doctor: "Dr. Robert Chen", rxNumber: "RX-2026-04821", date: "2026-05-10T09:45:00",
    medications: [
      { name: "Lisinopril", dosage: "10mg", form: "Tablet", qty: 1, unitPrice: 8.50 },
      { name: "Metformin HCl", dosage: "500mg", form: "Tablet", qty: 1, unitPrice: 6.75 },
    ],
    total: 15.25, paymentStatus: "Paid", status: "Pending",
    statusHistory: [{ status: "Pending", timestamp: "2026-05-10T09:45:00", actor: "System" }],
    specialInstructions: "Take with food. Monitor blood pressure weekly.",
  },
  {
    id: "ORD-002",
    patient: { name: "Mohamed Ali", dob: "1990-07-22", insurance: "Aetna HMO", allergies: [] },
    doctor: "Dr. Emily Chen", rxNumber: "RX-2026-04822", date: "2026-05-10T10:15:00",
    medications: [
      { name: "Amoxicillin", dosage: "500mg", form: "Capsule", qty: 2, unitPrice: 12.99 },
    ],
    total: 25.98, paymentStatus: "Paid", status: "Processing",
    statusHistory: [
      { status: "Pending", timestamp: "2026-05-10T10:15:00", actor: "System" },
      { status: "Processing", timestamp: "2026-05-10T10:30:00", actor: "Dr. Hassan" },
    ],
  },
  {
    id: "ORD-003",
    patient: { name: "Nour Hassan", dob: "1978-11-08", insurance: "Medicare", allergies: ["Sulfa"] },
    doctor: "Dr. Amanda Torres", rxNumber: "RX-2026-04823", date: "2026-05-10T11:00:00",
    medications: [
      { name: "Ibuprofen", dosage: "200mg", form: "Tablet", qty: 1, unitPrice: 4.99 },
    ],
    total: 4.99, paymentStatus: "Paid", status: "Ready",
    statusHistory: [
      { status: "Pending", timestamp: "2026-05-10T11:00:00", actor: "System" },
      { status: "Processing", timestamp: "2026-05-10T11:12:00", actor: "Dr. Hassan" },
      { status: "Ready", timestamp: "2026-05-10T11:25:00", actor: "Dr. Hassan" },
    ],
  },
  {
    id: "ORD-004",
    patient: { name: "Ahmed Mostafa", dob: "1965-05-30", insurance: "Cigna PPO", allergies: [] },
    doctor: "Dr. Sarah Jenkins", rxNumber: "RX-2026-04824", date: "2026-05-09T14:20:00",
    medications: [
      { name: "Atorvastatin", dosage: "20mg", form: "Tablet", qty: 1, unitPrice: 11.50 },
    ],
    total: 11.50, paymentStatus: "Insurance", status: "Dispensed",
    statusHistory: [
      { status: "Pending", timestamp: "2026-05-09T14:20:00", actor: "System" },
      { status: "Processing", timestamp: "2026-05-09T14:35:00", actor: "Dr. Hassan" },
      { status: "Ready", timestamp: "2026-05-09T14:50:00", actor: "Dr. Hassan" },
      { status: "Dispensed", timestamp: "2026-05-09T15:05:00", actor: "Dr. Hassan" },
    ],
  },
  {
    id: "ORD-005",
    patient: { name: "Fatima Khaled", dob: "1992-09-12", insurance: "UnitedHealth", allergies: ["Aspirin"] },
    doctor: "Dr. Michael Chen", rxNumber: "RX-2026-04825", date: "2026-05-10T13:30:00",
    medications: [
      { name: "Omeprazole", dosage: "20mg", form: "Capsule", qty: 2, unitPrice: 15.25 },
    ],
    total: 30.50, paymentStatus: "Pending", status: "Pending",
    statusHistory: [{ status: "Pending", timestamp: "2026-05-10T13:30:00", actor: "System" }],
    specialInstructions: "Take 30 minutes before meals.",
  },
  {
    id: "ORD-006",
    patient: { name: "Omar Sayed", dob: "1988-01-25", insurance: "Aetna PPO", allergies: [] },
    doctor: "Dr. Robert Chen", rxNumber: "RX-2026-04826", date: "2026-05-09T16:00:00",
    medications: [
      { name: "Metformin HCl", dosage: "500mg", form: "Tablet", qty: 1, unitPrice: 6.75 },
    ],
    total: 6.75, paymentStatus: "Paid", status: "Cancelled",
    statusHistory: [
      { status: "Pending", timestamp: "2026-05-09T16:00:00", actor: "System" },
      { status: "Cancelled", timestamp: "2026-05-09T16:45:00", actor: "Dr. Hassan" },
    ],
  },
];
