"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePharmacist } from "../../context";
import {
  Pill, Clock, AlertTriangle, CheckCircle, Package, FileText,
  Eye, Play, Check, ArrowRight,
} from "lucide-react";
import { STATUS_COLORS, getStockStatus } from "@/data/pharmacist-data";

export default function PharmacistDashboardPage() {
  const router = useRouter();
  const { products, orders, updateOrderStatus } = usePharmacist();

  const totalProducts = products.filter((p) => p.active).length;
  const pendingOrders = orders.filter((o) => o.status === "Pending").length;
  const lowStockAlerts = products.filter((p) => p.stock <= p.minThreshold && p.active).length;
  const dispensedToday = orders.filter((o) => o.status === "Dispensed").length;

  const lowStockProducts = products
    .filter((p) => p.stock < p.minThreshold && p.active)
    .sort((a, b) => a.stock - b.stock)
    .slice(0, 5);

  const recentOrders = orders.slice(0, 6);

  const kpis = [
    { label: "Total Products", value: totalProducts, icon: Pill, color: "bg-blue-100 text-blue-600", iconBg: "bg-blue-50" },
    { label: "Pending Orders", value: pendingOrders, icon: Clock, color: "bg-amber-100 text-amber-600", iconBg: "bg-amber-50" },
    { label: "Low Stock Alerts", value: lowStockAlerts, icon: AlertTriangle, color: "bg-red-100 text-red-600", iconBg: "bg-red-50" },
    { label: "Dispensed Today", value: dispensedToday, icon: CheckCircle, color: "bg-emerald-100 text-emerald-600", iconBg: "bg-emerald-50" },
  ];

  function getActionButton(order: (typeof orders)[0]) {
    switch (order.status) {
      case "Pending":
        return (
          <button
            onClick={() => updateOrderStatus(order.id, "Processing")}
            className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent)] px-2.5 py-1 text-xs font-bold text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            <Play className="h-3 w-3" /> Process
          </button>
        );
      case "Processing":
        return (
          <button
            onClick={() => updateOrderStatus(order.id, "Ready")}
            className="inline-flex items-center gap-1 rounded-lg bg-purple-600 px-2.5 py-1 text-xs font-bold text-white transition-colors hover:bg-purple-700"
          >
            <Check className="h-3 w-3" /> Ready
          </button>
        );
      case "Ready":
        return (
          <button
            onClick={() => updateOrderStatus(order.id, "Dispensed")}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
          >
            <CheckCircle className="h-3 w-3" /> Dispense
          </button>
        );
      default:
        return null;
    }
  }

  return (
    <div className="animate-fade-in-up space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="group flex items-center gap-4 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5 shadow-[0_4px_24px_var(--card-shadow)] transition-all hover:shadow-lg"
          >
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${kpi.color}`}>
              <kpi.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--text-secondary)]">{kpi.label}</p>
              <p className="text-2xl font-black text-[var(--text-primary)]">{kpi.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Two columns: Recent Orders + Stock Alerts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recent Orders — takes 2/3 */}
        <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-[0_4px_24px_var(--card-shadow)] xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-black text-[var(--text-primary)]">Recent Orders</h2>
            <Link href="/pharmacist/orders" className="text-sm font-bold text-[var(--accent)] hover:text-[var(--accent-hover)]">
              View All →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  <th className="pb-3 pr-4 font-bold text-[var(--text-secondary)]">Order #</th>
                  <th className="pb-3 pr-4 font-bold text-[var(--text-secondary)]">Patient</th>
                  <th className="hidden pb-3 pr-4 font-bold text-[var(--text-secondary)] md:table-cell">Medications</th>
                  <th className="pb-3 pr-4 font-bold text-[var(--text-secondary)]">Total</th>
                  <th className="pb-3 pr-4 font-bold text-[var(--text-secondary)]">Status</th>
                  <th className="pb-3 font-bold text-[var(--text-secondary)]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {recentOrders.map((order) => {
                  const sc = STATUS_COLORS[order.status];
                  return (
                    <tr key={order.id} className="transition-colors hover:bg-[var(--surface-raised)]">
                      <td className="py-3 pr-4 font-bold text-[var(--text-primary)]">#{order.id}</td>
                      <td className="py-3 pr-4 text-[var(--text-primary)]">{order.patient.name}</td>
                      <td className="hidden py-3 pr-4 text-[var(--text-secondary)] md:table-cell">
                        {order.medications.map((m) => `${m.name} ${m.dosage} x${m.qty}`).join(", ")}
                      </td>
                      <td className="py-3 pr-4 font-bold text-[var(--text-primary)]">${order.total.toFixed(2)}</td>
                      <td className="py-3 pr-4">
                        <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${sc.bg} ${sc.text}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-1.5">
                          {getActionButton(order)}
                          <Link
                            href="/pharmacist/orders"
                            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1 text-xs font-bold text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-raised)]"
                          >
                            <Eye className="h-3 w-3" /> View
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column: Stock Alerts + Quick Actions */}
        <div className="space-y-6">
          {/* Low Stock Alerts */}
          <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-[0_4px_24px_var(--card-shadow)]">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-black text-red-600">
              <AlertTriangle className="h-5 w-5" /> Low Stock Alerts
            </h2>
            <div className="space-y-3">
              {lowStockProducts.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] p-3 transition-colors hover:bg-[var(--surface-raised)]">
                  <div>
                    <p className="text-sm font-bold text-[var(--text-primary)]">{p.name} {p.dosage}</p>
                    <p className="text-xs font-bold text-red-600">{p.stock} units left</p>
                  </div>
                  <Link
                    href="/pharmacist/stock"
                    className="rounded-lg border border-[var(--accent)] px-3 py-1 text-xs font-bold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-white"
                  >
                    Reorder
                  </Link>
                </div>
              ))}
              {lowStockProducts.length === 0 && (
                <p className="text-center text-sm text-[var(--text-secondary)]">All products are well stocked ✓</p>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-[0_4px_24px_var(--card-shadow)]">
            <h2 className="mb-4 text-lg font-black text-[var(--text-primary)]">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                href="/pharmacist/products"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] text-sm font-black text-white shadow-[0_8px_24px_rgba(212,20,90,0.2)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                <Pill className="h-4 w-4" /> Add New Product
              </Link>
              <Link
                href="/pharmacist/orders"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm font-black text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]"
              >
                <Package className="h-4 w-4" /> Process Pending Orders
              </Link>
              <button
                onClick={() => router.push("/pharmacist/reports")}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm font-black text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]"
              >
                <FileText className="h-4 w-4" /> Generate Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
