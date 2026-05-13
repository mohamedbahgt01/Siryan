"use client";

import React, { useState } from "react";
import { usePharmacist } from "../../context";
import { STATUS_COLORS, NEXT_STATUS, type OrderStatus } from "@/data/pharmacist-data";
import { Search, ChevronDown, RefreshCw } from "lucide-react";

const STATUSES: OrderStatus[] = ["Pending", "Processing", "Ready", "Dispensed", "Cancelled"];

const TIMELINE_DOT: Record<OrderStatus, string> = {
  Pending: "bg-amber-400",
  Processing: "bg-blue-500",
  Ready: "bg-purple-500",
  Dispensed: "bg-emerald-500",
  Cancelled: "bg-red-500",
};

function fmtDate(iso: string) {
  return new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default function OrderStatusPage() {
  const { orders, updateOrderStatus } = usePharmacist();
  const [search, setSearch] = useState("");
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = orders.filter((o) => {
    if (!search) return true;
    return o.id.toLowerCase().includes(search.toLowerCase()) || o.patient.name.toLowerCase().includes(search.toLowerCase());
  });

  function showToast(msg: string) { setToast(msg); setTimeout(() => setToast(null), 3000); }

  function handleStatusChange(orderId: string, newStatus: OrderStatus) {
    const ok = updateOrderStatus(orderId, newStatus);
    if (ok) showToast(`Order #${orderId} → ${newStatus}`);
    else showToast(`Cannot change to ${newStatus}`);
    setDropdown(null);
  }

  function getValidNext(current: OrderStatus): OrderStatus[] {
    const opts: OrderStatus[] = [];
    const next = NEXT_STATUS[current];
    if (next) opts.push(next);
    if (current !== "Dispensed" && current !== "Cancelled") opts.push("Cancelled");
    return opts;
  }

  return (
    <div className="animate-fade-in-up space-y-6">
      {toast && (
        <div className="fixed right-6 top-24 z-50 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-lg">{toast}</div>
      )}

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[var(--text-primary)]">Order Status</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Track and update order statuses</p>
        </div>
        <div className="relative min-w-[240px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search order # or patient..." className="h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] pl-10 pr-4 text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10" />
        </div>
      </div>

      {/* Status pipeline summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {STATUSES.map((s) => {
          const count = orders.filter((o) => o.status === s).length;
          const sc = STATUS_COLORS[s];
          return (
            <div key={s} className="flex items-center gap-3 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-4 shadow-[0_4px_24px_var(--card-shadow)]">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${sc.bg}`}>
                <span className={`text-lg font-black ${sc.text}`}>{count}</span>
              </div>
              <span className="text-sm font-bold text-[var(--text-secondary)]">{s}</span>
            </div>
          );
        })}
      </div>

      {/* Orders table with inline status change */}
      <div className="overflow-x-auto rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] shadow-[0_4px_24px_var(--card-shadow)]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {["Order #", "Patient", "Date", "Total", "Current Status", "Timeline", "Action"].map((h) => (
                <th key={h} className="p-4 font-bold text-[var(--text-secondary)]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {filtered.map((order) => {
              const sc = STATUS_COLORS[order.status];
              const nextOpts = getValidNext(order.status);
              const isOpen = dropdown === order.id;
              return (
                <tr key={order.id} className="transition-colors hover:bg-[var(--surface-raised)]">
                  <td className="p-4 font-black text-[var(--text-primary)]">#{order.id}</td>
                  <td className="p-4 text-[var(--text-primary)]">{order.patient.name}</td>
                  <td className="p-4 text-[var(--text-secondary)]">{fmtDate(order.date)}</td>
                  <td className="p-4 font-bold text-[var(--text-primary)]">${order.total.toFixed(2)}</td>

                  {/* Clickable status badge */}
                  <td className="p-4">
                    <div className="relative">
                      <button
                        onClick={() => nextOpts.length > 0 ? setDropdown(isOpen ? null : order.id) : null}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${sc.bg} ${sc.text} ${nextOpts.length > 0 ? "cursor-pointer hover:opacity-80" : "cursor-default"}`}
                      >
                        {order.status}
                        {nextOpts.length > 0 && <ChevronDown className="h-3 w-3" />}
                      </button>
                      {isOpen && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setDropdown(null)} />
                          <div className="absolute left-0 top-full z-50 mt-1 w-44 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] py-1 shadow-xl">
                            {nextOpts.map((ns) => {
                              const nsc = STATUS_COLORS[ns];
                              return (
                                <button
                                  key={ns}
                                  onClick={() => handleStatusChange(order.id, ns)}
                                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-bold text-[var(--text-primary)] hover:bg-[var(--surface-raised)]"
                                >
                                  <span className={`h-2 w-2 rounded-full ${TIMELINE_DOT[ns]}`} />
                                  {ns === "Cancelled" ? "Cancel Order" : `Mark as ${ns}`}
                                </button>
                              );
                            })}
                          </div>
                        </>
                      )}
                    </div>
                  </td>

                  {/* Mini timeline */}
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      {order.statusHistory.map((h, i) => (
                        <div key={i} className="group relative flex items-center gap-1">
                          <div className={`h-2.5 w-2.5 rounded-full ${TIMELINE_DOT[h.status]}`} title={`${h.status} — ${fmtDate(h.timestamp)}`} />
                          {i < order.statusHistory.length - 1 && <div className="h-px w-3 bg-[var(--border)]" />}
                        </div>
                      ))}
                    </div>
                  </td>

                  {/* Quick action */}
                  <td className="p-4">
                    {nextOpts.length > 0 && NEXT_STATUS[order.status] && (
                      <button
                        onClick={() => handleStatusChange(order.id, NEXT_STATUS[order.status]!)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-bold text-white hover:bg-[var(--accent-hover)]"
                      >
                        <RefreshCw className="h-3 w-3" />
                        {order.status === "Pending" ? "Process" : order.status === "Processing" ? "Ready" : "Dispense"}
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
