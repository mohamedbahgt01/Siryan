"use client";

import React, { useState } from "react";
import { usePharmacist } from "../../context";
import { getStockStatus, CATEGORIES, STOCK_REASONS } from "@/data/pharmacist-data";
import { Search, X, TrendingUp, TrendingDown, Minus } from "lucide-react";

export default function PharmacistStockPage() {
  const { products, updateStock } = usePharmacist();
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [panel, setPanel] = useState<string | null>(null);
  const [action, setAction] = useState<"add" | "remove" | "set">("add");
  const [qty, setQty] = useState(0);
  const [reason, setReason] = useState<string>(STOCK_REASONS[0]);
  const [batch, setBatch] = useState("");
  const [expiry, setExpiry] = useState("");
  const [notes, setNotes] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const filtered = products.filter((p) => {
    if (!p.active) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (catFilter !== "All" && p.category !== catFilter) return false;
    return true;
  });

  const selected = panel ? products.find((p) => p.id === panel) : null;

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }

  function handleUpdate() {
    if (!selected || qty <= 0) return;
    let newStock = selected.stock;
    if (action === "add") newStock = selected.stock + qty;
    else if (action === "remove") newStock = Math.max(0, selected.stock - qty);
    else newStock = qty;
    updateStock(selected.id, action, qty, reason);
    showToast(`Stock updated: ${selected.name} now has ${newStock} units`);
    setPanel(null);
    setQty(0);
    setAction("add");
    setBatch(""); setExpiry(""); setNotes("");
  }

  return (
    <div className="animate-fade-in-up space-y-6">
      {toast && (
        <div className="fixed right-6 top-24 z-50 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-lg">
          {toast}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-[200px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] pl-10 pr-4 text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10" />
        </div>
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="h-11 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] px-4 text-sm font-bold text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none">
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {/* Stock Table */}
      <div className="overflow-x-auto rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] shadow-[0_4px_24px_var(--card-shadow)]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {["Product Name", "Category", "Current Stock", "Min. Threshold", "Status", "Last Updated", "Actions"].map((h) => (
                <th key={h} className="p-4 font-bold text-[var(--text-secondary)]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {filtered.map((p) => {
              const ss = getStockStatus(p.stock, p.minThreshold);
              return (
                <tr key={p.id} className="transition-colors hover:bg-[var(--surface-raised)]">
                  <td className="p-4 font-bold text-[var(--text-primary)]">{p.name} {p.dosage}</td>
                  <td className="p-4 text-[var(--text-secondary)]">{p.category}</td>
                  <td className="p-4 font-black text-[var(--text-primary)]">{p.stock}</td>
                  <td className="p-4 text-[var(--text-secondary)]">{p.minThreshold}</td>
                  <td className="p-4">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${ss.color}`}>{ss.label}</span>
                  </td>
                  <td className="p-4 text-[var(--text-secondary)]">{p.lastUpdated}</td>
                  <td className="p-4">
                    <button onClick={() => { setPanel(p.id); setQty(0); setAction("add"); }} className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[var(--accent-hover)]">
                      Update
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Update Stock Modal */}
      {panel && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={() => setPanel(null)}>
          <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setPanel(null)} className="absolute right-4 top-4 p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><X className="h-5 w-5" /></button>

            <h2 className="text-xl font-black text-[var(--text-primary)]">Update Stock</h2>
            <p className="mt-0.5 text-sm text-[var(--text-secondary)]">{selected.name} {selected.dosage}</p>

            {/* Stats */}
            <div className="mt-4 flex gap-4 rounded-xl border border-[var(--border)] p-4">
              <div className="text-center">
                <p className="text-3xl font-black text-[var(--text-primary)]">{selected.stock}</p>
                <p className="text-xs font-bold text-[var(--text-secondary)]">Current Stock</p>
              </div>
              <div className="h-10 w-px bg-[var(--border)]" />
              <div className="text-center">
                <p className="text-lg font-bold text-[var(--text-secondary)]">{selected.minThreshold}</p>
                <p className="text-xs font-bold text-[var(--text-secondary)]">Min Threshold</p>
              </div>
            </div>

            {/* Mini chart */}
            <div className="mt-4 rounded-xl border border-[var(--border)] p-3">
              <p className="mb-2 text-xs font-bold text-[var(--text-secondary)]">Stock History (7 days)</p>
              <div className="flex h-14 items-end gap-1">
                {selected.stockHistory.slice(-7).map((h, i) => {
                  const max = Math.max(...selected.stockHistory.map((x) => x.stock), 1);
                  const pct = max > 0 ? (h.stock / max) * 100 : 0;
                  return (
                    <div key={i} className="flex flex-1 flex-col items-center gap-0.5">
                      <div className="w-full rounded-t bg-[var(--accent)]/70" style={{ height: `${Math.max(pct, 4)}%` }} />
                      <span className="text-[9px] text-[var(--text-muted)]">{h.date.split(" ")[1] || h.date}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 space-y-4">
              {/* Action toggle */}
              <div>
                <label className="mb-2 block text-sm font-bold text-[var(--text-secondary)]">Action</label>
                <div className="flex gap-2">
                  {([["add", "Add Stock", TrendingUp], ["remove", "Remove", TrendingDown], ["set", "Set Exact", Minus]] as const).map(([a, label, Icon]) => (
                    <button key={a} onClick={() => setAction(a)} className={`flex flex-1 items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-xs font-bold transition-colors ${action === a ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]" : "border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]"}`}>
                      <Icon className="h-3.5 w-3.5" />{label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold text-[var(--text-secondary)]">Quantity</label>
                <input type="number" min="0" value={qty} onChange={(e) => setQty(+e.target.value)} className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10" />
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold text-[var(--text-secondary)]">Reason</label>
                <select value={reason} onChange={(e) => setReason(e.target.value)} className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-bold text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none">
                  {STOCK_REASONS.map((r) => <option key={r}>{r}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-sm font-bold text-[var(--text-secondary)]">Batch # (opt.)</label>
                  <input value={batch} onChange={(e) => setBatch(e.target.value)} placeholder="Optional" className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-[var(--text-secondary)]">Expiry (opt.)</label>
                  <input type="date" value={expiry} onChange={(e) => setExpiry(e.target.value)} className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none" />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold text-[var(--text-secondary)]">Notes (opt.)</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10" />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setPanel(null)} className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-bold text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]">Cancel</button>
              <button onClick={handleUpdate} disabled={qty <= 0} className="rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-black text-white shadow-[0_8px_24px_rgba(212,20,90,0.2)] hover:bg-[var(--accent-hover)] disabled:opacity-50">Update Stock</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
