"use client";

import React, { useState, useMemo } from "react";
import { usePharmacist } from "../../context";
import { STATUS_COLORS, NEXT_STATUS, type OrderStatus, type PharmOrder } from "@/data/pharmacist-data";
import { Search, Download, X, Pill, AlertTriangle, CheckSquare, Square } from "lucide-react";

const STATUS_TABS: (OrderStatus | "All")[] = ["All", "Pending", "Processing", "Ready", "Dispensed", "Cancelled"];
const DATE_FILTERS = ["Today", "This Week", "This Month", "All Time"] as const;

const STATUS_TIMELINE_COLORS: Record<OrderStatus, string> = {
  Pending: "bg-amber-400",
  Processing: "bg-blue-500",
  Ready: "bg-purple-500",
  Dispensed: "bg-emerald-500",
  Cancelled: "bg-red-500",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default function PharmacistOrdersPage() {
  const { orders, updateOrderStatus, bulkUpdateOrders } = usePharmacist();
  const [search, setSearch] = useState("");
  const [statusTab, setStatusTab] = useState<OrderStatus | "All">("All");
  const [dateFilter, setDateFilter] = useState<(typeof DATE_FILTERS)[number]>("All Time");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [detailId, setDetailId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [dispenseConfirm, setDispenseConfirm] = useState({ identity: false, meds: false });

  const filtered = useMemo(() => {
    const now = new Date();
    return orders.filter((o) => {
      if (search && !o.id.toLowerCase().includes(search.toLowerCase()) && !o.patient.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (statusTab !== "All" && o.status !== statusTab) return false;
      if (dateFilter !== "All Time") {
        const d = new Date(o.date);
        if (dateFilter === "Today") {
          if (d.toDateString() !== now.toDateString()) return false;
        } else if (dateFilter === "This Week") {
          const weekAgo = new Date(now); weekAgo.setDate(weekAgo.getDate() - 7);
          if (d < weekAgo) return false;
        } else if (dateFilter === "This Month") {
          if (d.getMonth() !== now.getMonth() || d.getFullYear() !== now.getFullYear()) return false;
        }
      }
      return true;
    });
  }, [orders, search, statusTab, dateFilter]);

  const detailOrder = detailId ? orders.find((o) => o.id === detailId) : null;

  function showToast(msg: string) { setToast(msg); setTimeout(() => setToast(null), 3000); }

  function advanceStatus(orderId: string) {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;
    const next = NEXT_STATUS[order.status];
    if (!next) return showToast(`Order is already ${order.status}`);
    const ok = updateOrderStatus(orderId, next);
    if (ok) showToast(`Order #${orderId} → ${next}`);
  }

  function cancelOrder(orderId: string) {
    const order = orders.find((o) => o.id === orderId);
    if (!order || order.status === "Dispensed") return showToast("Cannot cancel a dispensed order");
    if (order.status === "Cancelled") return showToast("Order already cancelled");
    updateOrderStatus(orderId, "Cancelled");
    showToast(`Order #${orderId} cancelled`);
    if (detailId === orderId) setDetailId(null);
  }

  function completeDispense(orderId: string) {
    if (!dispenseConfirm.identity || !dispenseConfirm.meds) return;
    updateOrderStatus(orderId, "Dispensed");
    showToast(`Order #${orderId} dispensed successfully`);
    setDetailId(null);
    setDispenseConfirm({ identity: false, meds: false });
  }

  function toggleSelect(id: string) {
    setSelected((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  }

  function bulkAction(status: OrderStatus) {
    bulkUpdateOrders([...selected], status);
    showToast(`${selected.size} orders marked as ${status}`);
    setSelected(new Set());
  }

  function renderActionButtons(order: PharmOrder) {
    const { status } = order;
    if (status === "Dispensed" || status === "Cancelled") return null;
    const next = NEXT_STATUS[status];
    const labels: Record<OrderStatus, string> = {
      Pending: "Start Processing", Processing: "Mark as Ready", Ready: "Dispense to Patient", Dispensed: "", Cancelled: "",
    };
    return (
      <div className="flex flex-wrap gap-2">
        {next && status !== "Ready" && (
          <button onClick={() => advanceStatus(order.id)} className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--accent-hover)]">
            {labels[status]}
          </button>
        )}
        {status === "Ready" && (
          <button onClick={() => { /* handled inline in detail */ advanceStatus(order.id); }} className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700">
            Dispense to Patient
          </button>
        )}
        <button onClick={() => cancelOrder(order.id)} className="rounded-xl border border-red-300 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50">
          Cancel Order
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in-up space-y-6">
      {toast && (
        <div className="fixed right-6 top-24 z-50 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-lg">{toast}</div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[200px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by order # or patient name..." className="h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] pl-10 pr-4 text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10" />
        </div>
        <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value as any)} className="h-11 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] px-4 text-sm font-bold text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none">
          {DATE_FILTERS.map((d) => <option key={d}>{d}</option>)}
        </select>
        <button
          onClick={() => {
            const rows = [["Order #","Patient","Status","Total","Date"].join(",")];
            filtered.forEach((o) => rows.push([o.id, o.patient.name, o.status, `$${o.total.toFixed(2)}`, formatDate(o.date)].join(",")));
            const blob = new Blob([rows.join("\n")], { type: "text/csv" });
            const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "orders_export.csv"; a.click();
          }}
          className="flex h-11 items-center gap-2 rounded-xl border border-[var(--border)] px-4 text-sm font-bold text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]"
        >
          <Download className="h-4 w-4" /> Export
        </button>
      </div>

      {/* Status Tabs */}
      <div className="flex flex-wrap gap-2">
        {STATUS_TABS.map((tab) => {
          const count = tab === "All" ? orders.length : orders.filter((o) => o.status === tab).length;
          return (
            <button key={tab} onClick={() => setStatusTab(tab)} className={`rounded-xl px-4 py-2 text-sm font-bold transition-colors ${statusTab === tab ? "bg-[var(--accent)] text-white shadow-[0_8px_24px_rgba(212,20,90,0.2)]" : "border border-[var(--border)] bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]"}`}>
              {tab} <span className={`ml-1 rounded-full px-1.5 py-0.5 text-xs ${statusTab === tab ? "bg-white/20" : "bg-[var(--surface-raised)]"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Orders list */}
      <div className="space-y-4">
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-10 text-center text-[var(--text-secondary)]">No orders found.</div>
        )}
        {filtered.map((order) => {
          const sc = STATUS_COLORS[order.status];
          const isSelected = selected.has(order.id);
          return (
            <div key={order.id} className={`rounded-2xl border bg-[var(--card-bg)] shadow-[0_4px_24px_var(--card-shadow)] transition-all ${isSelected ? "border-[var(--accent)]" : "border-[var(--card-border)]"}`}>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
                <div className="flex items-center gap-3">
                  <button onClick={() => toggleSelect(order.id)} className="text-[var(--text-muted)] hover:text-[var(--accent)]">
                    {isSelected ? <CheckSquare className="h-5 w-5 text-[var(--accent)]" /> : <Square className="h-5 w-5" />}
                  </button>
                  <div>
                    <p className="font-black text-[var(--text-primary)]">Order #{order.id}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{order.patient.name} · {formatDate(order.date)}</p>
                  </div>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${sc.bg} ${sc.text}`}>{order.status}</span>
              </div>

              {/* Medications */}
              <div className="border-b border-[var(--border-subtle)] px-5 py-3 space-y-1">
                {order.medications.map((m, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-[var(--text-primary)]">
                      <Pill className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {m.name} {m.dosage} {m.form} ×{m.qty}
                    </span>
                    <span className="font-bold text-[var(--text-primary)]">${(m.unitPrice * m.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <div className="text-sm text-[var(--text-secondary)]">
                  <span className="font-black text-[var(--text-primary)]">Total: ${order.total.toFixed(2)}</span>
                  <span className="mx-2">·</span>
                  <span>{order.paymentStatus}</span>
                  <span className="mx-2">·</span>
                  <span>Dr. {order.doctor.replace("Dr. ", "")}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setDetailId(order.id)} className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-bold text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]">View Details</button>
                  {order.status !== "Dispensed" && order.status !== "Cancelled" && (
                    <button onClick={() => { setDetailId(order.id); }} className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--accent-hover)]">Process Order</button>
                  )}
                  <button onClick={() => window.print()} className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-bold text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]">Print Label</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bulk Action Bar */}
      {selected.size > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between border-t border-[var(--border)] bg-[var(--card-bg)] px-6 py-4 shadow-2xl">
          <p className="font-bold text-[var(--text-primary)]">{selected.size} order{selected.size > 1 ? "s" : ""} selected</p>
          <div className="flex gap-3">
            <button onClick={() => bulkAction("Processing")} className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700">Mark as Processing</button>
            <button onClick={() => bulkAction("Ready")} className="rounded-xl bg-purple-600 px-4 py-2 text-sm font-bold text-white hover:bg-purple-700">Mark as Ready</button>
            <button onClick={() => bulkAction("Cancelled")} className="rounded-xl border border-red-300 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50">Cancel Selected</button>
            <button onClick={() => setSelected(new Set())} className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-bold text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]">Clear</button>
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {detailId && detailOrder && (
        <div className="fixed inset-0 z-50 flex items-start justify-end bg-black/40 backdrop-blur-sm" onClick={() => setDetailId(null)}>
          <div className="relative h-full w-full max-w-lg overflow-y-auto bg-[var(--card-bg)] p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-[var(--text-primary)]">Order #{detailOrder.id}</h2>
              <button onClick={() => setDetailId(null)} className="rounded-lg p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><X className="h-5 w-5" /></button>
            </div>

            {/* Status badge */}
            <div className="mt-2">
              <span className={`rounded-full px-3 py-1 text-sm font-bold ${STATUS_COLORS[detailOrder.status].bg} ${STATUS_COLORS[detailOrder.status].text}`}>{detailOrder.status}</span>
            </div>

            {/* Patient info */}
            <div className="mt-5 rounded-xl border border-[var(--border)] p-4 space-y-1 text-sm">
              <p className="font-black text-[var(--text-primary)]">Patient Information</p>
              <p className="text-[var(--text-secondary)]"><span className="font-bold text-[var(--text-primary)]">Name:</span> {detailOrder.patient.name}</p>
              <p className="text-[var(--text-secondary)]"><span className="font-bold text-[var(--text-primary)]">DOB:</span> {detailOrder.patient.dob}</p>
              <p className="text-[var(--text-secondary)]"><span className="font-bold text-[var(--text-primary)]">Insurance:</span> {detailOrder.patient.insurance}</p>
              {detailOrder.patient.allergies.length > 0 && (
                <div className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-red-700">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="font-bold text-xs">Allergies: {detailOrder.patient.allergies.join(", ")}</span>
                </div>
              )}
            </div>

            {/* Prescription */}
            <div className="mt-4 rounded-xl border border-[var(--border)] p-4 space-y-1 text-sm">
              <p className="font-black text-[var(--text-primary)]">Prescription Details</p>
              <p className="text-[var(--text-secondary)]"><span className="font-bold text-[var(--text-primary)]">Doctor:</span> {detailOrder.doctor}</p>
              <p className="text-[var(--text-secondary)]"><span className="font-bold text-[var(--text-primary)]">Rx #:</span> {detailOrder.rxNumber}</p>
              <p className="text-[var(--text-secondary)]"><span className="font-bold text-[var(--text-primary)]">Date:</span> {formatDate(detailOrder.date)}</p>
              {detailOrder.specialInstructions && (
                <p className="text-[var(--text-secondary)]"><span className="font-bold text-[var(--text-primary)]">Instructions:</span> {detailOrder.specialInstructions}</p>
              )}
            </div>

            {/* Medications table */}
            <div className="mt-4 overflow-x-auto rounded-xl border border-[var(--border)]">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-[var(--border)] text-left">
                  {["Medication", "Dosage", "Qty", "Price", "Subtotal"].map((h) => <th key={h} className="p-3 font-bold text-[var(--text-secondary)]">{h}</th>)}
                </tr></thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {detailOrder.medications.map((m, i) => (
                    <tr key={i}>
                      <td className="p-3 font-bold text-[var(--text-primary)]">{m.name} {m.form}</td>
                      <td className="p-3 text-[var(--text-secondary)]">{m.dosage}</td>
                      <td className="p-3 text-[var(--text-secondary)]">{m.qty}</td>
                      <td className="p-3 text-[var(--text-secondary)]">${m.unitPrice.toFixed(2)}</td>
                      <td className="p-3 font-bold text-[var(--text-primary)]">${(m.unitPrice * m.qty).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot><tr className="border-t border-[var(--border)]">
                  <td colSpan={4} className="p-3 font-black text-[var(--text-primary)]">Total</td>
                  <td className="p-3 font-black text-[var(--accent)]">${detailOrder.total.toFixed(2)}</td>
                </tr></tfoot>
              </table>
            </div>

            {/* Status Timeline */}
            <div className="mt-5">
              <p className="mb-3 font-black text-[var(--text-primary)]">Status Timeline</p>
              <div className="space-y-3">
                {detailOrder.statusHistory.map((h, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`mt-0.5 h-3 w-3 shrink-0 rounded-full ${STATUS_TIMELINE_COLORS[h.status]}`} />
                    <div>
                      <p className="text-sm font-bold text-[var(--text-primary)]">{h.status}</p>
                      <p className="text-xs text-[var(--text-muted)]">{formatDate(h.timestamp)} · {h.actor}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-3">
              {detailOrder.status === "Pending" && (
                <button onClick={() => { updateOrderStatus(detailOrder.id, "Processing"); showToast("Order is now Processing"); }} className="w-full rounded-xl bg-[var(--accent)] py-3 text-sm font-black text-white hover:bg-[var(--accent-hover)]">
                  Start Processing
                </button>
              )}
              {detailOrder.status === "Processing" && (
                <button onClick={() => { updateOrderStatus(detailOrder.id, "Ready"); showToast("Order is now Ready"); }} className="w-full rounded-xl bg-purple-600 py-3 text-sm font-black text-white hover:bg-purple-700">
                  Mark as Ready
                </button>
              )}
              {detailOrder.status === "Ready" && (
                <div className="rounded-xl border border-[var(--border)] p-4 space-y-3">
                  <p className="font-black text-[var(--text-primary)]">Dispense Confirmation</p>
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input type="checkbox" checked={dispenseConfirm.identity} onChange={(e) => setDispenseConfirm((p) => ({ ...p, identity: e.target.checked }))} className="accent-[var(--accent)] h-4 w-4" />
                    <span className="text-[var(--text-secondary)]">I confirm patient identity verified</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input type="checkbox" checked={dispenseConfirm.meds} onChange={(e) => setDispenseConfirm((p) => ({ ...p, meds: e.target.checked }))} className="accent-[var(--accent)] h-4 w-4" />
                    <span className="text-[var(--text-secondary)]">I confirm all medications dispensed</span>
                  </label>
                  <button onClick={() => completeDispense(detailOrder.id)} disabled={!dispenseConfirm.identity || !dispenseConfirm.meds} className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-black text-white hover:bg-emerald-700 disabled:opacity-50">
                    Complete Dispense
                  </button>
                </div>
              )}
              {detailOrder.status !== "Dispensed" && detailOrder.status !== "Cancelled" && (
                <button onClick={() => cancelOrder(detailOrder.id)} className="w-full rounded-xl border border-red-300 py-3 text-sm font-bold text-red-600 hover:bg-red-50">
                  Cancel Order
                </button>
              )}
              <div className="flex gap-3">
                <button onClick={() => window.print()} className="flex-1 rounded-xl border border-[var(--border)] py-2.5 text-sm font-bold text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]">Print Label</button>
                <button onClick={() => window.print()} className="flex-1 rounded-xl border border-[var(--border)] py-2.5 text-sm font-bold text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]">Print Receipt</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
