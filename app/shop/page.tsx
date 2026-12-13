import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "@/components/ShopView";

export const metadata: Metadata = { title: "Shop All" };

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh] animate-pulse bg-ink/5" />}>
      <ShopView />
    </Suspense>
  );
}
