"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart, AlertTriangle, Package } from "lucide-react";
import type { PharmacyProduct } from "@/lib/types";

interface ProductCardProps {
  product: PharmacyProduct;
  onAddToCart?: (product: PharmacyProduct) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const isLowStock = product.stock <= product.restockThreshold;

  return (
    <GlassCard className="hover:shadow-md transition-all duration-200 group flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="p-2.5 rounded-xl bg-brand-primary/10 text-brand-primary">
          <Package className="h-5 w-5" />
        </div>
        <div className="flex items-center gap-2">
          {product.prescriptionRequired && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-700 px-2 py-0.5 text-[10px] font-semibold">
              <AlertTriangle className="h-3 w-3" /> Rx Required
            </span>
          )}
          {isLowStock && (
            <span className="inline-flex items-center rounded-full bg-red-100 text-red-700 px-2 py-0.5 text-[10px] font-semibold">
              Low Stock
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <Link href={`/Pharmacy_Storefront/${product.id}`} className="flex-1">
        <h4 className="text-sm font-semibold text-brand-text group-hover:text-brand-primary transition-colors">
          {product.name}
        </h4>
        <p className="text-xs text-brand-muted mt-0.5">{product.genericName}</p>
        <div className="flex items-center gap-2 mt-2">
          <Badge variant="secondary">{product.category}</Badge>
          <span className="text-xs text-brand-muted">
            {product.dosageForm} · {product.strength}
          </span>
        </div>
        <p className="text-xs text-brand-muted mt-2 line-clamp-2">
          {product.description}
        </p>
      </Link>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-brand-outline/20">
        <div>
          <p className="text-lg font-bold text-brand-text">
            ${product.unitPrice.toFixed(2)}
          </p>
          <p className="text-[10px] text-brand-muted">
            {product.stock} in stock
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={(e) => {
            e.preventDefault();
            onAddToCart?.(product);
          }}
          className="gap-1.5"
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          Add
        </Button>
      </div>
    </GlassCard>
  );
}
