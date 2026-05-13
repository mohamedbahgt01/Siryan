"use client";

import { usePharmacist } from "../../context";
import { BarChart3, TrendingUp, FileText, Clock, Package, CheckCircle, AlertTriangle, XCircle } from "lucide-react";

export default function PharmacistReportsPage() {
  const { products, orders } = usePharmacist();

  // ── Real computed stats ──
  const totalRevenue = orders
    .filter((o) => o.status === "Dispensed")
    .reduce((sum, o) => sum + o.total, 0);

  const orderCounts = {
    total: orders.length,
    dispensed: orders.filter((o) => o.status === "Dispensed").length,
    pending: orders.filter((o) => o.status === "Pending").length,
    processing: orders.filter((o) => o.status === "Processing").length,
    ready: orders.filter((o) => o.status === "Ready").length,
    cancelled: orders.filter((o) => o.status === "Cancelled").length,
  };

  const stockCounts = {
    total: products.filter((p) => p.active).length,
    inStock: products.filter((p) => p.active && p.stock > p.minThreshold).length,
    lowStock: products.filter((p) => p.active && p.stock > 0 && p.stock <= p.minThreshold).length,
    outOfStock: products.filter((p) => p.active && p.stock === 0).length,
  };

  // Top 5 products by unit price × sold (approximated from orders)
  const productSales: Record<string, { name: string; units: number; revenue: number }> = {};
  orders.filter((o) => o.status === "Dispensed").forEach((o) => {
    o.medications.forEach((m) => {
      const key = `${m.name} ${m.dosage}`;
      if (!productSales[key]) productSales[key] = { name: key, units: 0, revenue: 0 };
      productSales[key].units += m.qty;
      productSales[key].revenue += m.qty * m.unitPrice;
    });
  });
  const topProducts = Object.values(productSales).sort((a, b) => b.revenue - a.revenue).slice(0, 5);

  return (
    <div className="animate-fade-in-up space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-[var(--text-primary)]">Reports</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">Live analytics snapshot for your pharmacy</p>
      </div>

      {/* KPI summary row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Revenue */}
        <div className="flex items-center gap-4 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5 shadow-[0_4px_24px_var(--card-shadow)]">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
            <BarChart3 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--text-secondary)]">Total Revenue</p>
            <p className="text-2xl font-black text-[var(--text-primary)]">${totalRevenue.toFixed(2)}</p>
            <p className="text-xs text-[var(--text-muted)]">From {orderCounts.dispensed} dispensed orders</p>
          </div>
        </div>

        {/* Orders */}
        <div className="flex items-center gap-4 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5 shadow-[0_4px_24px_var(--card-shadow)]">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--text-secondary)]">Total Orders</p>
            <p className="text-2xl font-black text-[var(--text-primary)]">{orderCounts.total}</p>
            <p className="text-xs text-[var(--text-muted)]">{orderCounts.pending} pending · {orderCounts.cancelled} cancelled</p>
          </div>
        </div>

        {/* Stock */}
        <div className="flex items-center gap-4 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5 shadow-[0_4px_24px_var(--card-shadow)]">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--text-secondary)]">Active Products</p>
            <p className="text-2xl font-black text-[var(--text-primary)]">{stockCounts.total}</p>
            <p className="text-xs text-[var(--text-muted)]">{stockCounts.lowStock} low · {stockCounts.outOfStock} out of stock</p>
          </div>
        </div>
      </div>

      {/* Two-column: Order breakdown + Stock breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Order Status Breakdown */}
        <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-[0_4px_24px_var(--card-shadow)]">
          <h2 className="mb-4 text-base font-black text-[var(--text-primary)]">Order Summary</h2>
          <div className="space-y-3">
            {[
              { label: "Dispensed",  value: orderCounts.dispensed,  icon: CheckCircle, color: "text-emerald-600 bg-emerald-100" },
              { label: "Pending",    value: orderCounts.pending,    icon: Clock,        color: "text-amber-600 bg-amber-100" },
              { label: "Processing", value: orderCounts.processing, icon: TrendingUp,   color: "text-blue-600 bg-blue-100" },
              { label: "Ready",      value: orderCounts.ready,      icon: Package,      color: "text-purple-600 bg-purple-100" },
              { label: "Cancelled",  value: orderCounts.cancelled,  icon: XCircle,      color: "text-red-600 bg-red-100" },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] p-3">
                <div className="flex items-center gap-3">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-bold text-[var(--text-primary)]">{label}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-24 overflow-hidden rounded-full bg-[var(--surface-raised)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent)]"
                      style={{ width: orderCounts.total > 0 ? `${(value / orderCounts.total) * 100}%` : "0%" }}
                    />
                  </div>
                  <span className="w-6 text-right text-sm font-black text-[var(--text-primary)]">{value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stock Status Breakdown */}
        <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-[0_4px_24px_var(--card-shadow)]">
          <h2 className="mb-4 text-base font-black text-[var(--text-primary)]">Stock Analytics</h2>
          <div className="space-y-3">
            {[
              { label: "In Stock",      value: stockCounts.inStock,     color: "text-emerald-600 bg-emerald-100", bar: "bg-emerald-500" },
              { label: "Low Stock",     value: stockCounts.lowStock,    color: "text-amber-600 bg-amber-100",    bar: "bg-amber-500" },
              { label: "Out of Stock",  value: stockCounts.outOfStock,  color: "text-red-600 bg-red-100",        bar: "bg-red-500" },
            ].map(({ label, value, color, bar }) => (
              <div key={label} className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] p-3">
                <div className="flex items-center gap-3">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${color}`}>
                    <AlertTriangle className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-bold text-[var(--text-primary)]">{label}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-24 overflow-hidden rounded-full bg-[var(--surface-raised)]">
                    <div
                      className={`h-full rounded-full ${bar}`}
                      style={{ width: stockCounts.total > 0 ? `${(value / stockCounts.total) * 100}%` : "0%" }}
                    />
                  </div>
                  <span className="w-6 text-right text-sm font-black text-[var(--text-primary)]">{value}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Top Products */}
          {topProducts.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-3 text-sm font-black text-[var(--text-secondary)]">Top Dispensed Products</h3>
              <div className="space-y-2">
                {topProducts.map((p) => (
                  <div key={p.name} className="flex items-center justify-between text-sm">
                    <span className="truncate font-bold text-[var(--text-primary)]">{p.name}</span>
                    <div className="flex gap-3 text-right text-[var(--text-secondary)]">
                      <span>{p.units} units</span>
                      <span className="font-black text-[var(--accent)]">${p.revenue.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Coming soon — advanced features */}
      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card-bg)] py-14">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)]/10">
          <Clock className="h-7 w-7 text-[var(--accent)]" />
        </div>
        <p className="text-lg font-black text-[var(--text-primary)]">Advanced reporting coming soon</p>
        <p className="max-w-sm text-center text-sm text-[var(--text-secondary)]">
          Exportable PDF/CSV reports, date-range charts, and trend forecasts will be available in the next release.
        </p>
      </div>
    </div>
  );
}
