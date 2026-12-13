"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS, type Category, type Concern } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { CloseIcon, SearchIcon } from "./Icons";
import { inr } from "@/lib/format";

const SORTS = {
  featured: "Featured",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  discount: "Biggest discount",
  name: "Name A–Z",
} as const;
type Sort = keyof typeof SORTS;

const CONCERN_LABELS: Record<Concern, string> = {
  tan: "De-tan",
  glow: "Glow & brighten",
  oily: "Oil control",
  dry: "Hydration",
  frizz: "Anti-frizz",
  damaged: "Repair",
  longwear: "Long-wear",
  everyday: "Everyday",
};

const MAX_PRICE = Math.max(...PRODUCTS.map((p) => p.price));

export function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const cat = (params.get("c") as Category | null) ?? null;
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const [concerns, setConcerns] = useState<Concern[]>([]);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);

  const setCat = (c: Category | null) => router.replace(c ? `/shop?c=${c}` : "/shop", { scroll: false });

  const list = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const out = PRODUCTS.filter(
      (p) =>
        (!cat || p.category === cat) &&
        p.price <= maxPrice &&
        (concerns.length === 0 || concerns.some((c) => p.concerns.includes(c))) &&
        terms.every((t) => `${p.name} ${p.line} ${p.benefits.join(" ")}`.toLowerCase().includes(t)),
    );
    const sorted = [...out];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "discount") sorted.sort((a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp);
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [cat, q, sort, concerns, maxPrice]);

  const availableConcerns = useMemo(() => {
    const set = new Set<Concern>();
    PRODUCTS.filter((p) => !cat || p.category === cat).forEach((p) => p.concerns.forEach((c) => set.add(c)));
    return [...set];
  }, [cat]);

  const active = CATEGORIES.find((c) => c.id === cat);
  const filtersOn = q || concerns.length || maxPrice < MAX_PRICE;

  return (
    <>
      <section className="relative overflow-hidden bg-white pt-16 pb-10">
        <div className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-brand-soft blur-[80px]" />
        <span className="pointer-events-none absolute right-4 -bottom-6 hidden font-display text-[12rem] leading-none text-ink/[0.04] italic md:block">BEB</span>
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6">
          <nav className="text-[11px] tracking-[0.2em] text-muted uppercase">Home <span className="mx-2">/</span> Shop{active ? <> <span className="mx-2">/</span> <span className="text-brand">{active.label}</span></> : null}</nav>
          <h1 key={cat ?? "all"} className="fade-up mt-4 font-display text-[clamp(3rem,7vw,5.5rem)] leading-none tracking-[-0.02em]">
            {active ? active.label : <>The <i className="text-gradient">Collection</i></>}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-muted">{active ? active.blurb : "25 essentials across skincare, makeup, hair & body."}</p>
          <div className="no-scrollbar -mx-4 mt-10 flex justify-start gap-2 overflow-x-auto px-4 sm:justify-center">
            {[{ id: null, label: "All", n: PRODUCTS.length }, ...CATEGORIES.map((c) => ({ id: c.id, label: c.label, n: PRODUCTS.filter((p) => p.category === c.id).length }))].map((c) => (
              <button
                key={c.label}
                onClick={() => {
                  setCat(c.id);
                  setConcerns([]);
                }}
                className={`flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-[12px] font-semibold tracking-[0.1em] uppercase transition ${
                  cat === c.id ? "border-ink bg-ink text-white shadow-lg" : "border-line bg-white text-ink hover:border-ink"
                }`}
              >
                {c.label}
                <span className={`rounded-full px-1.5 text-[10px] ${cat === c.id ? "bg-brand text-white" : "bg-sand text-muted"}`}>{c.n}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="sticky top-0 z-30 border-y border-line bg-white/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <label className="flex min-w-[200px] flex-1 items-center gap-2 rounded-full border border-black/10 bg-white px-4 focus-within:border-brand">
            <SearchIcon width={18} height={18} className="text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter products…" className="h-10 flex-1 bg-transparent text-sm outline-none" />
            {q && (
              <button onClick={() => setQ("")} aria-label="Clear search"><CloseIcon width={16} height={16} /></button>
            )}
          </label>
          <label className="flex items-center gap-3 rounded-full border border-black/10 bg-white px-4 py-2 text-sm">
            <span className="text-muted">Up to</span>
            <input type="range" min={249} max={MAX_PRICE} step={50} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} className="w-24 sm:w-32" />
            <span className="w-14 font-semibold tabular-nums">{inr(maxPrice)}</span>
          </label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-10 rounded-full border border-black/10 bg-white px-4 text-sm font-medium outline-none focus:border-brand"
            aria-label="Sort products"
          >
            {Object.entries(SORTS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>
        <div className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3 sm:px-6">
          {availableConcerns.map((c) => {
            const on = concerns.includes(c);
            return (
              <button
                key={c}
                onClick={() => setConcerns((cs) => (on ? cs.filter((x) => x !== c) : [...cs, c]))}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  on ? "border-brand bg-brand text-white" : "border-black/15 bg-white hover:border-brand hover:text-brand"
                }`}
              >
                {on ? "✓ " : ""}{CONCERN_LABELS[c]}
              </button>
            );
          })}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between text-sm">
          <p className="text-muted"><b className="text-ink">{list.length}</b> product{list.length === 1 ? "" : "s"}</p>
          {filtersOn ? (
            <button
              onClick={() => {
                setQ("");
                setConcerns([]);
                setMaxPrice(MAX_PRICE);
              }}
              className="font-semibold text-brand underline underline-offset-4"
            >
              Clear filters
            </button>
          ) : null}
        </div>
        {list.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-3xl">Nothing matches… yet</p>
            <p className="mt-2 text-muted">Try removing a filter or searching something else.</p>
          </div>
        ) : (
          <div key={`${cat}-${sort}`} className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
            {list.map((p, i) => (
              <div key={p.slug} className="fade-up" style={{ animationDelay: `${Math.min(i, 12) * 45}ms` }}>
                <ProductCard product={p} priority={i < 4} />
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
