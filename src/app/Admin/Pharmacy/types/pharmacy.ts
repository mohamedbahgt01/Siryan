export type OrderStatus = "In Transit" | "Processing" | "Ready for Pickup";

export interface IncomingOrder {
  id: string;
  supplier: string;
  expectedDelivery: string;
  itemsCount: string;
  status: OrderStatus;
}

export interface CriticalItem {
  id: string;
  name: string;
  unitsLeft: number;
  totalUnits: number;
}
