import React from "react";
import { AppShell } from "@/components/layout/app-shell";
import { ProductDetails } from "@/components/pharmacy/product-details";
import { GlassCard } from "@/components/ui/glass-card";
import { Package } from "lucide-react";
import { pharmacyProducts } from "@/lib/data/pharmacy";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PharmacyProductPage({ params }: Props) {
  const { id } = await params;
  const product = pharmacyProducts.find((p) => p.id === id);

  if (!product) {
    return (
      <AppShell title="Product Not Found">
        <GlassCard className="text-center py-16">
          <Package className="h-16 w-16 text-[var(--text-secondary)]/30 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">Product Not Found</h2>
          <p className="text-sm text-[var(--text-secondary)]">The medication you&apos;re looking for doesn&apos;t exist or has been removed.</p>
        </GlassCard>
      </AppShell>
    );
  }

  return (
    <AppShell title={product.name}>
      <ProductDetails product={product} />
    </AppShell>
  );
}
