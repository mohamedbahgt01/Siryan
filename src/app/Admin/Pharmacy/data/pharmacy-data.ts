import { IncomingOrder, CriticalItem } from "../types/pharmacy";

export const incomingOrders: IncomingOrder[] = [
  { id: "#ORD-7782", supplier: "PharmaCorp Global", expectedDelivery: "Today, 2:00 PM", itemsCount: "14 pallets", status: "In Transit" },
  { id: "#ORD-7781", supplier: "MediSupply Inc.", expectedDelivery: "Tomorrow, 9:00 AM", itemsCount: "3 boxes (Urgent)", status: "Processing" },
  { id: "#ORD-7779", supplier: "BioGenetics Lab", expectedDelivery: "Oct 24, 2023", itemsCount: "2 cold-chain boxes", status: "Ready for Pickup" },
];

export const criticalInventory: CriticalItem[] = [
  { id: "1", name: "Amoxicillin 500mg", unitsLeft: 15, totalUnits: 100 },
  { id: "2", name: "Epinephrine Auto-Injectors", unitsLeft: 8, totalUnits: 50 },
  { id: "3", name: "Saline IV Bags (1L)", unitsLeft: 42, totalUnits: 150 },
];
