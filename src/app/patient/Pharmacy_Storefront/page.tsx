"use client";

import React, { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/layouts/dashboard-layout";
import { ProductCard } from "@/components/pharmacy/product-card";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ShoppingCart, Package, X } from "lucide-react";
import { pharmacyProducts, pharmacyCategories } from "@/lib/data/pharmacy";
import type { PharmacyProduct, CartItem } from "@/lib/types";

export default function PharmacyPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);

  const filtered = useMemo(() => {
    return pharmacyProducts.filter((p) => {
      const matchesSearch = !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.genericName.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());
      const matchesCat = activeCategory === "All" || p.category === activeCategory;
      return matchesSearch && matchesCat;
    });
  }, [search, activeCategory]);

  const addToCart = (product: PharmacyProduct) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.product.id === product.id);
      if (existing) {
        return prev.map((c) => c.product.id === product.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((c) => c.product.id !== productId));
  };

  const cartTotal = cart.reduce((sum, c) => sum + c.product.unitPrice * c.quantity, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  return (
    <DashboardLayout role="patient" title="Pharmacy">
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">Pharmacy Storefront</h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1">Browse and order medications and medical supplies</p>
          </div>
          {cartCount > 0 && (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm text-[var(--text-primary)]">
                <ShoppingCart className="h-5 w-5 text-[var(--primary)]" />
                <span className="font-semibold">{cartCount} items</span>
                <span className="text-[var(--text-secondary)]">·</span>
                <span className="font-bold text-[var(--primary)]">${cartTotal.toFixed(2)}</span>
              </div>
              <Button variant="primary" size="sm" className="gap-2">
                <ShoppingCart className="h-4 w-4" /> Checkout
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <GlassCard padding="sm" className="mb-6">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]/50 h-4 w-4" />
            <Input
              placeholder="Search medications..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {pharmacyCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? "bg-[var(--primary)] text-white shadow-sm"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface-raised)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Product Grid */}
        <div className="lg:col-span-3">
          {filtered.length === 0 ? (
            <GlassCard className="text-center py-12">
              <Package className="h-12 w-12 text-[var(--text-secondary)]/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">No Products Found</h3>
              <p className="text-sm text-[var(--text-secondary)]">Try adjusting your search or category filter</p>
            </GlassCard>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 animate-stagger">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
          )}
        </div>

        {/* Cart Summary */}
        <div className="lg:col-span-1">
          <GlassCard className="sticky top-24">
            <div className="flex items-center gap-2 mb-4">
              <ShoppingCart className="h-5 w-5 text-[var(--primary)]" />
              <h3 className="font-semibold text-[var(--text-primary)]">Cart Summary</h3>
            </div>
            {cart.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingCart className="h-10 w-10 text-[var(--text-secondary)]/20 mx-auto mb-3" />
                <p className="text-sm text-[var(--text-secondary)]">Your cart is empty</p>
                <p className="text-xs text-[var(--text-secondary)]/60 mt-1">Add medications to get started</p>
              </div>
            ) : (
              <>
                <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex items-center justify-between p-2 rounded-lg bg-[var(--surface-raised)]/50">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-[var(--text-primary)] truncate">{item.product.name}</p>
                        <p className="text-xs text-[var(--text-secondary)]">{item.quantity}x ${item.product.unitPrice.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[var(--text-primary)]">${(item.product.unitPrice * item.quantity).toFixed(2)}</span>
                        <button onClick={() => removeFromCart(item.product.id)} className="p-1 rounded hover:bg-red-100 text-[var(--text-secondary)] hover:text-red-600" aria-label="Remove item">
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[var(--border)] pt-3">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-[var(--text-secondary)]">Total</span>
                    <span className="text-lg font-bold text-[var(--primary)]">${cartTotal.toFixed(2)}</span>
                  </div>
                  <Button variant="primary" className="w-full gap-2">
                    <ShoppingCart className="h-4 w-4" /> Place Order
                  </Button>
                </div>
              </>
            )}
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
