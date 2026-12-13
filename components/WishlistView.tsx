"use client";

import Link from "next/link";
import { getProduct } from "@/lib/products";
import { actions, useStore } from "@/lib/store";
import { ProductCard } from "./ProductCard";
import { BagIcon, HeartIcon } from "./Icons";

export function WishlistView() {
  const wishlist = useStore((s) => s.wishlist);
  const items = wishlist.map((s) => getProduct(s)!).filter(Boolean);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">Saved for later</p>
          <h1 className="mt-2 font-display text-5xl">Wishlist</h1>
        </div>
        {items.length > 0 && (
          <button onClick={() => actions.addMany(items.map((p) => p.slug))} className="flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand">
            <BagIcon width={18} height={18} /> Add all to bag
          </button>
        )}
      </div>
      {items.length === 0 ? (
        <div className="py-24 text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-soft text-brand"><HeartIcon width={36} height={36} /></div>
          <p className="mt-6 font-display text-3xl">No favourites yet</p>
          <p className="mt-2 text-muted">Tap the heart on any product to save it here.</p>
          <Link href="/shop" className="mt-8 inline-block rounded-full bg-ink px-8 py-4 text-sm font-semibold text-white hover:bg-brand">Explore products</Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <div key={p.slug} className="fade-up"><ProductCard product={p} /></div>
          ))}
        </div>
      )}
    </section>
  );
}
