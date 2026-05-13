"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { usePharmacist } from "../../context";
import {
  Search, Plus, Grid3X3, List, Edit, Package, XCircle, X, Pill,
} from "lucide-react";
import { CATEGORIES, getStockStatus, type MedForm, type PharmProduct } from "@/data/pharmacist-data";

const FORMS: MedForm[] = ["Tablet", "Capsule", "Liquid", "Injection"];
const STOCK_FILTERS = ["All", "In Stock", "Low Stock", "Out of Stock"] as const;
const CAT_COLORS: Record<string, string> = {
  Antibiotics: "bg-amber-100 text-amber-700",
  Cardiovascular: "bg-blue-100 text-blue-700",
  Antidiabetic: "bg-purple-100 text-purple-700",
  "Pain Relief": "bg-emerald-100 text-emerald-700",
  Gastrointestinal: "bg-teal-100 text-teal-700",
  Respiratory: "bg-cyan-100 text-cyan-700",
  Allergy: "bg-pink-100 text-pink-700",
  Dermatology: "bg-orange-100 text-orange-700",
};

const emptyForm = {
  name: "", genericName: "", category: "Antibiotics", form: "Tablet" as MedForm,
  dosage: "", description: "", price: 0, stock: 0, minThreshold: 50, rxRequired: false,
};

export default function PharmacistProductsPage() {
  const router = useRouter();
  const { products, addProduct, updateProduct, deleteProduct } = usePharmacist();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [stockFilter, setStockFilter] = useState<(typeof STOCK_FILTERS)[number]>("All");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (!p.active) return false;
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.genericName.toLowerCase().includes(search.toLowerCase())) return false;
      if (category !== "All" && p.category !== category) return false;
      if (stockFilter === "In Stock" && p.stock <= p.minThreshold) return false;
      if (stockFilter === "Low Stock" && (p.stock >= p.minThreshold || p.stock === 0)) return false;
      if (stockFilter === "Out of Stock" && p.stock !== 0) return false;
      return true;
    });
  }, [products, search, category, stockFilter]);

  function openEdit(p: PharmProduct) {
    setEditId(p.id);
    setFormData({ name: p.name, genericName: p.genericName, category: p.category, form: p.form, dosage: p.dosage, description: p.description, price: p.price, stock: p.stock, minThreshold: p.minThreshold, rxRequired: p.rxRequired });
    setModal("edit");
  }

  function handleSave() {
    if (!formData.name.trim()) return;
    if (modal === "add") {
      addProduct({ ...formData, id: "", lastUpdated: "", stockHistory: [] } as any);
      showToast("Product added successfully");
    } else if (modal === "edit" && editId) {
      updateProduct(editId, formData);
      showToast("Product updated successfully");
    }
    setModal(null);
    setFormData(emptyForm);
    setEditId(null);
  }

  function handleDelete() {
    if (editId) {
      deleteProduct(editId);
      showToast("Product deleted");
      setModal(null);
      setEditId(null);
    }
  }

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }

  return (
    <div className="animate-fade-in-up space-y-6">
      {/* Toast */}
      {toast && (
        <div className="fixed right-6 top-24 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-lg animate-fade-in-up">
          {toast}
        </div>
      )}

      {/* Top Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search medications..."
            className="h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] pl-10 pr-4 text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-11 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] px-4 text-sm font-bold text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
        >
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>

        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value as any)}
          className="h-11 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] px-4 text-sm font-bold text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
        >
          {STOCK_FILTERS.map((s) => <option key={s}>{s}</option>)}
        </select>

        <div className="flex rounded-xl border border-[var(--border)] overflow-hidden">
          <button onClick={() => setViewMode("grid")} className={`p-2.5 ${viewMode === "grid" ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]"}`}>
            <Grid3X3 className="h-4 w-4" />
          </button>
          <button onClick={() => setViewMode("table")} className={`p-2.5 ${viewMode === "table" ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]"}`}>
            <List className="h-4 w-4" />
          </button>
        </div>

        <button
          onClick={() => { setFormData(emptyForm); setModal("add"); }}
          className="flex h-11 items-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-black text-white shadow-[0_8px_24px_rgba(212,20,90,0.2)] transition-colors hover:bg-[var(--accent-hover)]"
        >
          <Plus className="h-4 w-4" /> Add New Product
        </button>
      </div>

      {/* Grid View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => {
            const ss = getStockStatus(p.stock, p.minThreshold);
            return (
              <div key={p.id} className="group rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5 shadow-[0_4px_24px_var(--card-shadow)] transition-all hover:shadow-lg">
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10">
                    <Pill className="h-6 w-6 text-[var(--accent)]" />
                  </div>
                  <div className="flex gap-1.5">
                    {p.rxRequired && (
                      <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">Rx Required</span>
                    )}
                    {p.stock < 20 && p.stock > 0 && (
                      <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700">Low Stock</span>
                    )}
                    {p.stock === 0 && (
                      <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-600">Out of Stock</span>
                    )}
                  </div>
                </div>

                <h3 className="text-base font-black text-[var(--text-primary)]">{p.name}</h3>
                <p className="text-xs text-[var(--text-muted)]">{p.genericName}</p>

                <div className="mt-2 flex items-center gap-2">
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${CAT_COLORS[p.category] || "bg-gray-100 text-gray-600"}`}>
                    {p.category}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)]">{p.form} · {p.dosage}</span>
                </div>

                <p className="mt-2 line-clamp-2 text-xs text-[var(--text-secondary)]">{p.description}</p>

                <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                  <div>
                    <p className="text-lg font-black text-[var(--text-primary)]">${p.price.toFixed(2)}</p>
                    <p className={`text-xs font-bold ${ss.color.split(" ")[1]}`}>{p.stock} in stock</p>
                  </div>
                  <div className="flex gap-1.5">
                    <button onClick={() => openEdit(p)} className="rounded-lg border border-[var(--border)] p-2 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => router.push("/pharmacist/stock")}
                      title="Update Stock"
                      className="rounded-lg border border-[var(--border)] p-2 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Package className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="overflow-x-auto rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] shadow-[0_4px_24px_var(--card-shadow)]">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="p-4 font-bold text-[var(--text-secondary)]">Product</th>
                <th className="p-4 font-bold text-[var(--text-secondary)]">Category</th>
                <th className="p-4 font-bold text-[var(--text-secondary)]">Form</th>
                <th className="p-4 font-bold text-[var(--text-secondary)]">Price</th>
                <th className="p-4 font-bold text-[var(--text-secondary)]">Stock</th>
                <th className="p-4 font-bold text-[var(--text-secondary)]">Status</th>
                <th className="p-4 font-bold text-[var(--text-secondary)]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {filtered.map((p) => {
                const ss = getStockStatus(p.stock, p.minThreshold);
                return (
                  <tr key={p.id} className="transition-colors hover:bg-[var(--surface-raised)]">
                    <td className="p-4">
                      <p className="font-bold text-[var(--text-primary)]">{p.name} {p.dosage}</p>
                      <p className="text-xs text-[var(--text-muted)]">{p.genericName}</p>
                    </td>
                    <td className="p-4"><span className={`rounded-full px-2 py-0.5 text-xs font-bold ${CAT_COLORS[p.category] || "bg-gray-100 text-gray-600"}`}>{p.category}</span></td>
                    <td className="p-4 text-[var(--text-secondary)]">{p.form}</td>
                    <td className="p-4 font-bold text-[var(--text-primary)]">${p.price.toFixed(2)}</td>
                    <td className="p-4 font-bold">{p.stock}</td>
                    <td className="p-4"><span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${ss.color}`}>{ss.label}</span></td>
                    <td className="p-4">
                      <button onClick={() => openEdit(p)} className="rounded-lg border border-[var(--border)] px-3 py-1 text-xs font-bold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">
                        Edit
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Add/Edit Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={() => setModal(null)}>
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setModal(null)} className="absolute right-4 top-4 rounded-lg p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
              <X className="h-5 w-5" />
            </button>
            <h2 className="mb-6 text-xl font-black text-[var(--text-primary)]">
              {modal === "add" ? "Add New Product" : "Edit Product"}
            </h2>

            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-bold text-[var(--text-secondary)]">Product Name *</label>
                <input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-[var(--text-secondary)]">Generic Name</label>
                <input value={formData.genericName} onChange={(e) => setFormData({ ...formData, genericName: e.target.value })} className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-bold text-[var(--text-secondary)]">Category</label>
                  <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-bold text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none">
                    {CATEGORIES.filter((c) => c !== "All").map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-[var(--text-secondary)]">Form</label>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {FORMS.map((f) => (
                      <label key={f} className="flex items-center gap-1 text-xs font-bold text-[var(--text-secondary)] cursor-pointer">
                        <input type="radio" name="form" checked={formData.form === f} onChange={() => setFormData({ ...formData, form: f })} className="accent-[var(--accent)]" />
                        {f}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-bold text-[var(--text-secondary)]">Dosage</label>
                  <input value={formData.dosage} onChange={(e) => setFormData({ ...formData, dosage: e.target.value })} placeholder="e.g. 500mg" className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-[var(--text-secondary)]">Price ($)</label>
                  <input type="number" min="0" step="0.01" value={formData.price} onChange={(e) => setFormData({ ...formData, price: +e.target.value })} className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-bold text-[var(--text-secondary)]">Description</label>
                <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-bold text-[var(--text-secondary)]">Stock Quantity</label>
                  <input type="number" min="0" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: +e.target.value })} className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-[var(--text-secondary)]">Min. Threshold</label>
                  <input type="number" min="0" value={formData.minThreshold} onChange={(e) => setFormData({ ...formData, minThreshold: +e.target.value })} className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <label className="text-sm font-bold text-[var(--text-secondary)]">Rx Required</label>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, rxRequired: !formData.rxRequired })}
                  className={`relative h-6 w-11 rounded-full transition-colors ${formData.rxRequired ? "bg-[var(--accent)]" : "bg-[var(--border)]"}`}
                >
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${formData.rxRequired ? "translate-x-5" : "translate-x-0.5"}`} />
                </button>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              {modal === "edit" ? (
                <button onClick={handleDelete} className="rounded-xl border border-red-300 px-4 py-2 text-sm font-bold text-red-600 transition-colors hover:bg-red-50">
                  Delete Product
                </button>
              ) : <div />}
              <div className="flex gap-3">
                <button onClick={() => setModal(null)} className="rounded-xl border border-[var(--border)] px-5 py-2 text-sm font-bold text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-raised)]">
                  Cancel
                </button>
                <button onClick={handleSave} className="rounded-xl bg-[var(--accent)] px-5 py-2 text-sm font-black text-white shadow-[0_8px_24px_rgba(212,20,90,0.2)] transition-colors hover:bg-[var(--accent-hover)]">
                  {modal === "add" ? "Save Product" : "Update Product"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
