"use client";

import React from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import {
  Package,
  AlertTriangle,
  Thermometer,
  Calendar,
  Hash,
  Factory,
  Pill,
  ShoppingCart,
  ArrowLeft,
  BarChart3,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import type { PharmacyProduct } from "@/lib/types";

interface ProductDetailsProps {
  product: PharmacyProduct;
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const stockPct = (product.stock / (product.restockThreshold * 5)) * 100;
  const isLowStock = product.stock <= product.restockThreshold;

  return (
    <div className="space-y-6">
      {/* Back */}
      <Link
        href="/Pharmacy_Storefront"
        className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Pharmacy
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-2xl bg-[var(--primary)]/10 text-[var(--primary)]">
                  <Package className="h-8 w-8" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-[var(--text-primary)]">
                    {product.name}
                  </h1>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {product.genericName}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge>{product.category}</Badge>
                    <Badge variant="secondary">{product.dosageForm}</Badge>
                    {product.prescriptionRequired && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-700 px-2.5 py-0.5 text-xs font-semibold">
                        <AlertTriangle className="h-3 w-3" /> Prescription
                        Required
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <p className="text-2xl font-bold text-[var(--primary)]">
                ${product.unitPrice.toFixed(2)}
              </p>
            </div>
            <Separator className="my-4" />
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {product.description}
            </p>
          </GlassCard>

          {/* Metadata grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <GlassCard padding="sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                  <Pill className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-wider">
                    Strength
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {product.strength}
                  </p>
                </div>
              </div>
            </GlassCard>
            <GlassCard padding="sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-violet-50 text-violet-600">
                  <Hash className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-wider">
                    NDC Code
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {product.ndcCode}
                  </p>
                </div>
              </div>
            </GlassCard>
            <GlassCard padding="sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                  <Factory className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-wider">
                    Manufacturer
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {product.manufacturer}
                  </p>
                </div>
              </div>
            </GlassCard>
            <GlassCard padding="sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
                  <Thermometer className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-wider">
                    Storage
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {product.storageRequirements}
                  </p>
                </div>
              </div>
            </GlassCard>
            <GlassCard padding="sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-pink-50 text-pink-600">
                  <Calendar className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-wider">
                    Expiry Date
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {product.expiryDate}
                  </p>
                </div>
              </div>
            </GlassCard>
            <GlassCard padding="sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[var(--primary-container)] text-[var(--primary)]">
                  <Hash className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-wider">
                    Batch Number
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {product.batchNumber}
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Inventory */}
          <GlassCard>
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="h-4 w-4 text-[var(--primary)]" />
              <h3 className="font-semibold text-[var(--text-primary)]">Inventory</h3>
            </div>
            <div className="text-center mb-4">
              <p className="text-3xl font-bold text-[var(--text-primary)]">
                {product.stock}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">Units Available</p>
            </div>
            <Progress
              value={stockPct}
              indicatorColor={isLowStock ? "#dc2626" : "#059669"}
              className="mb-2"
            />
            <div className="flex items-center justify-between text-xs">
              <span className="text-[var(--text-secondary)]">
                Restock at: {product.restockThreshold}
              </span>
              {isLowStock && (
                <span className="text-red-600 font-semibold">
                  Below Threshold!
                </span>
              )}
            </div>
            <Button variant="primary" className="w-full mt-4 gap-2">
              <ShoppingCart className="h-4 w-4" /> Add to Cart
            </Button>
            {isLowStock && (
              <Button variant="outline" className="w-full mt-2 gap-2">
                <RefreshCw className="h-4 w-4" /> Request Restock
              </Button>
            )}
          </GlassCard>

          {/* Alternatives */}
          <GlassCard>
            <h3 className="font-semibold text-[var(--text-primary)] mb-3">
              Therapeutic Alternatives
            </h3>
            <div className="space-y-2">
              {product.therapeuticAlternatives.map((alt) => (
                <div
                  key={alt}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--surface-raised)]/50 hover:bg-[var(--surface-raised)] transition-colors"
                >
                  <span className="text-sm text-[var(--text-primary)]">{alt}</span>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
