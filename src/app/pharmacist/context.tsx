"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import {
  type PharmProduct,
  type PharmOrder,
  type OrderStatus,
  type MedForm,
  initialProducts,
  initialOrders,
  NEXT_STATUS,
} from "@/data/pharmacist-data";

interface PharmacistState {
  products: PharmProduct[];
  orders: PharmOrder[];
  addProduct: (p: Omit<PharmProduct, "id" | "lastUpdated" | "stockHistory" | "active">) => void;
  updateProduct: (id: string, data: Partial<PharmProduct>) => void;
  deleteProduct: (id: string) => void;
  updateStock: (id: string, action: "add" | "remove" | "set", qty: number, reason: string) => void;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus) => boolean;
  bulkUpdateOrders: (orderIds: string[], newStatus: OrderStatus) => void;
}

const PharmacistContext = createContext<PharmacistState | null>(null);

export function usePharmacist() {
  const ctx = useContext(PharmacistContext);
  if (!ctx) throw new Error("usePharmacist must be used within PharmacistProvider");
  return ctx;
}

export function PharmacistProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<PharmProduct[]>(initialProducts);
  const [orders, setOrders] = useState<PharmOrder[]>(initialOrders);

  const addProduct = useCallback((p: Omit<PharmProduct, "id" | "lastUpdated" | "stockHistory" | "active">) => {
    const newProduct: PharmProduct = {
      ...p,
      id: `PRD-${String(Date.now()).slice(-4)}`,
      lastUpdated: new Date().toISOString().split("T")[0],
      stockHistory: [{ date: "Today", stock: p.stock }],
      active: true,
    };
    setProducts((prev) => [newProduct, ...prev]);
  }, []);

  const updateProduct = useCallback((id: string, data: Partial<PharmProduct>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...data, lastUpdated: new Date().toISOString().split("T")[0] } : p)));
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const updateStock = useCallback((id: string, action: "add" | "remove" | "set", qty: number, reason: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        let newStock = p.stock;
        if (action === "add") newStock = p.stock + qty;
        else if (action === "remove") newStock = Math.max(0, p.stock - qty);
        else newStock = qty;
        return {
          ...p,
          stock: newStock,
          lastUpdated: new Date().toISOString().split("T")[0],
          stockHistory: [...p.stockHistory.slice(-6), { date: "Today", stock: newStock }],
        };
      })
    );
  }, []);

  const updateOrderStatus = useCallback((orderId: string, newStatus: OrderStatus): boolean => {
    let success = false;
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        if (o.status === "Dispensed" || o.status === "Cancelled") return o;
        if (newStatus !== "Cancelled" && NEXT_STATUS[o.status] !== newStatus) return o;
        success = true;
        return {
          ...o,
          status: newStatus,
          statusHistory: [
            ...o.statusHistory,
            { status: newStatus, timestamp: new Date().toISOString(), actor: "Dr. Hassan" },
          ],
        };
      })
    );
    return success;
  }, []);

  const bulkUpdateOrders = useCallback((orderIds: string[], newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (!orderIds.includes(o.id)) return o;
        if (o.status === "Dispensed" || o.status === "Cancelled") return o;
        if (newStatus !== "Cancelled" && NEXT_STATUS[o.status] !== newStatus) return o;
        return {
          ...o,
          status: newStatus,
          statusHistory: [
            ...o.statusHistory,
            { status: newStatus, timestamp: new Date().toISOString(), actor: "Dr. Hassan" },
          ],
        };
      })
    );
  }, []);

  return (
    <PharmacistContext.Provider
      value={{ products, orders, addProduct, updateProduct, deleteProduct, updateStock, updateOrderStatus, bulkUpdateOrders }}
    >
      {children}
    </PharmacistContext.Provider>
  );
}
