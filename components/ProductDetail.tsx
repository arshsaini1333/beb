"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PRODUCTS, FREE_SHIPPING_AT, type Product } from "@/lib/products";
import { actions, useStore } from "@/lib/store";
import { inr, pctOff } from "@/lib/format";
import { QtyStepper } from "./Overlays";
import { ProductCard } from "./ProductCard";
import { BagIcon, HeartIcon, LeafIcon, ShieldIcon, TruckIcon } from "./Icons";
import { RecentlyViewed } from "./home/Sections";

export function ProductDetail({ product: p }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"benefits" | "how">("benefits");
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [showBar, setShowBar] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);
  const wished = useStore((s) => s.wishlist.includes(p.slug));
  const inCart = useStore((s) => s.cart.find((l) => l.slug === p.slug)?.qty ?? 0);

  useEffect(() => {
    actions.viewed(p.slug);
  }, [p.slug]);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const related = PRODUCTS.filter((x) => x.category === p.category && x.slug !== p.slug)
    .sort((a, b) => b.concerns.filter((c) => p.concerns.includes(c)).length - a.concerns.filter((c) => p.concerns.includes(c)).length)
    .slice(0, 4);

  const cat = p.category === "hair" ? "Hair Care" : p.category[0].toUpperCase() + p.category.slice(1);

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <nav className="flex flex-wrap gap-2 text-xs text-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand">Home</Link> /
          <Link href={`/shop?c=${p.category}`} className="hover:text-brand">{cat}</Link> /
          <span className="text-ink">{p.name}</span>
        </nav>
      </div>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:gap-14">
        {/* Image with zoom lens */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div
            className="relative aspect-[4/5] cursor-zoom-in overflow-hidden rounded-[32px] bg-ink-2"
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse") return;
              const r = e.currentTarget.getBoundingClientRect();
              setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
            }}
            onPointerLeave={() => setZoom(null)}
          >
            <Image
              src={p.image}
              alt={`BEB ${p.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 640px"
              className="object-cover transition-transform duration-200 ease-out"
              style={zoom ? { transform: "scale(2)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
            />
            <div className="pointer-events-none absolute top-4 left-4 flex gap-2">
              {p.badge && <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold tracking-wide uppercase">{p.badge}</span>}
              <span className="rounded-full bg-brand px-3 py-1 text-[11px] font-bold text-white">−{pctOff(p.price, p.mrp)}%</span>
            </div>
            {!zoom && (
              <span className="pointer-events-none absolute right-4 bottom-4 hidden rounded-full bg-black/50 px-3 py-1.5 text-xs text-white backdrop-blur lg:block">
                Hover to zoom
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">{cat}</p>
          <h1 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">{p.name}</h1>
          <p className="mt-2 text-muted">{p.line}{p.size ? ` · ${p.size}` : ""}</p>

          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-bold">{inr(p.price)}</span>
            <span className="text-lg text-muted line-through">{inr(p.mrp)}</span>
            <span className="rounded-full bg-brand-soft px-3 py-1 text-sm font-bold text-brand">Save {inr(p.mrp - p.price)}</span>
          </div>
          <p className="mt-1 text-xs text-muted">Inclusive of all taxes</p>

          <p className="mt-6 text-[16px] leading-relaxed text-ink/80">{p.description}</p>

          <div ref={ctaRef} className="mt-8 flex flex-wrap items-center gap-3">
            <QtyStepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(10, n)))} />
            <button
              onClick={() => actions.addToCart(p.slug, qty, { open: true })}
              className="flex min-w-[200px] flex-1 items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 text-sm font-semibold text-white transition hover:bg-brand active:scale-[0.98]"
            >
              <BagIcon width={18} height={18} /> Add to bag · {inr(p.price * qty)}
            </button>
            <button
              onClick={() => actions.toggleWishlist(p.slug)}
              className={`grid h-[52px] w-[52px] place-items-center rounded-full border-2 transition ${wished ? "border-brand bg-brand text-white" : "border-black/15 hover:border-brand hover:text-brand"}`}
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={wished}
            >
              <HeartIcon filled={wished} />
            </button>
          </div>
          {inCart > 0 && (
            <p className="fade-up mt-3 text-sm text-green-700">
              ✓ {inCart} in your bag ·{" "}
              <button onClick={() => actions.openCart(true)} className="font-semibold underline">View bag</button>
            </p>
          )}

          <div className="mt-8 grid grid-cols-3 gap-2 text-center text-xs">
            {[
              { i: TruckIcon, t: `Free shipping over ${inr(FREE_SHIPPING_AT)}` },
              { i: ShieldIcon, t: "Suits all skin types" },
              { i: LeafIcon, t: p.category === "hair" ? "Paraben free" : "Gentle formula" },
            ].map(({ i: I, t }) => (
              <div key={t} className="rounded-2xl bg-sand p-3">
                <I width={22} height={22} className="mx-auto text-brand" />
                <p className="mt-2 leading-tight">{t}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <div className="flex gap-6 border-b border-black/10" role="tablist">
              {[
                ["benefits", "Key benefits"],
                ["how", "How to use"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => setTab(id as "benefits" | "how")}
                  className={`relative pb-3 text-sm font-semibold transition ${tab === id ? "text-ink" : "text-muted hover:text-ink"}`}
                >
                  {label}
                  <span className={`absolute bottom-[-1px] left-0 h-[2px] w-full bg-brand transition-transform duration-300 ${tab === id ? "scale-x-100" : "scale-x-0"}`} />
                </button>
              ))}
            </div>
            <div key={tab} className="fade-up pt-6">
              {tab === "benefits" ? (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {p.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-3 rounded-2xl bg-sand p-4 text-sm font-medium">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">✓</span>
                      {b}
                    </li>
                  ))}
                </ul>
              ) : (
                <ol className="space-y-3">
                  {p.howToUse.map((s, i) => (
                    <li key={s} className="flex gap-4 rounded-2xl bg-sand p-4 text-sm">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink font-bold text-white">{i + 1}</span>
                      <span className="pt-1.5">{s}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-sand py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">Complete the routine</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">You may also love</h2>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {related.map((r) => (
                <ProductCard key={r.slug} product={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <RecentlyViewed exclude={p.slug} />

      {/* Sticky add-to-bag bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-black/10 bg-white/95 backdrop-blur-xl transition-transform duration-500 ${showBar ? "translate-y-0" : "translate-y-full"}`}
        aria-hidden={!showBar}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <span className="relative h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-ink-2">
            <Image src={p.image} alt="" fill sizes="40px" className="object-cover" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{p.name}</p>
            <p className="text-sm"><b>{inr(p.price)}</b> <span className="text-xs text-muted line-through">{inr(p.mrp)}</span></p>
          </div>
          <button
            tabIndex={showBar ? 0 : -1}
            onClick={() => actions.addToCart(p.slug, qty, { open: true })}
            className="flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-2"
          >
            <BagIcon width={16} height={16} /> <span className="hidden sm:inline">Add to bag</span><span className="sm:hidden">Add</span>
          </button>
        </div>
      </div>
    </>
  );
}
