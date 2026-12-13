"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { actions, cartTotals, useStore } from "@/lib/store";
import { FREE_SHIPPING_AT, PRODUCTS, getProduct } from "@/lib/products";
import { inr, pctOff } from "@/lib/format";
import { ArrowIcon, BagIcon, CloseIcon, HeartIcon, MinusIcon, PlusIcon, SearchIcon, TrashIcon, TruckIcon } from "./Icons";

function useLockScroll(lock: boolean) {
  useEffect(() => {
    if (!lock) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [lock]);
}

function useEsc(active: boolean, fn: () => void) {
  useEffect(() => {
    if (!active) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && fn();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [active, fn]);
}

export function QtyStepper({ value, onChange, small }: { value: number; onChange: (n: number) => void; small?: boolean }) {
  const s = small ? "h-8 w-8" : "h-11 w-11";
  return (
    <div className="inline-flex items-center rounded-full border border-black/10 bg-white">
      <button className={`${s} grid place-items-center rounded-full transition hover:bg-black/5`} onClick={() => onChange(value - 1)} aria-label="Decrease quantity">
        <MinusIcon width={16} height={16} />
      </button>
      <span className={`w-7 text-center font-semibold tabular-nums ${small ? "text-sm" : ""}`} aria-live="polite">{value}</span>
      <button className={`${s} grid place-items-center rounded-full transition hover:bg-black/5`} onClick={() => onChange(value + 1)} aria-label="Increase quantity">
        <PlusIcon width={16} height={16} />
      </button>
    </div>
  );
}

/* ───────────────────────── Cart drawer ───────────────────────── */
function CartDrawer() {
  const open = useStore((s) => s.cartOpen);
  const cart = useStore((s) => s.cart);
  const coupon = useStore((s) => s.coupon);
  const t = useMemo(() => cartTotals(cart, coupon), [cart, coupon]);
  const [code, setCode] = useState("");
  const [codeMsg, setCodeMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const close = useMemo(() => () => actions.openCart(false), []);
  useLockScroll(open);
  useEsc(open, close);

  const toFree = Math.max(0, FREE_SHIPPING_AT - (t.subtotal - t.discount));
  const pct = Math.min(100, ((t.subtotal - t.discount) / FREE_SHIPPING_AT) * 100);
  const suggestions = PRODUCTS.filter((p) => !cart.some((l) => l.slug === p.slug) && p.price <= Math.max(toFree, 299) + 150).slice(0, 6);

  return (
    <div className={`fixed inset-0 z-[70] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div className={`absolute inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} onClick={close} />
      <aside
        role="dialog"
        aria-label="Shopping bag"
        className={`absolute top-0 right-0 flex h-full w-full max-w-[440px] flex-col bg-cream transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
          open ? "translate-x-0 shadow-2xl" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
          <h2 className="font-display text-2xl">
            Your Bag <span className="font-sans text-base text-muted">({t.count})</span>
          </h2>
          <button onClick={close} className="rounded-full p-2 hover:bg-black/5" aria-label="Close bag">
            <CloseIcon />
          </button>
        </div>

        {cart.length > 0 && (
          <div className="border-b border-black/10 px-5 py-3">
            <p className="flex items-center gap-2 text-[13px]">
              <TruckIcon width={18} height={18} className="text-brand" />
              {toFree > 0 ? (
                <>You&apos;re <b>{inr(toFree)}</b> away from <b>free shipping</b></>
              ) : (
                <b className="text-brand">Yay! You&apos;ve unlocked free shipping 🎉</b>
              )}
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/10">
              <div className="h-full rounded-full bg-gradient-to-r from-brand to-brand-2 transition-[width] duration-700" style={{ width: `${pct}%` }} />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="grid h-20 w-20 place-items-center rounded-full bg-brand-soft text-brand">
                <BagIcon width={36} height={36} />
              </div>
              <p className="mt-4 font-display text-2xl">Your bag is empty</p>
              <p className="mt-1 text-sm text-muted">Let&apos;s find something bold & beautiful.</p>
              <Link href="/shop" onClick={close} className="mt-6 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-brand">
                Start shopping
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((l) => {
                const p = getProduct(l.slug)!;
                return (
                  <li key={l.slug} className="fade-up flex gap-3 rounded-2xl bg-white p-3">
                    <Link href={`/products/${p.slug}`} onClick={close} className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-ink-2">
                      <Image src={p.image} alt={p.name} fill sizes="80px" className="object-cover" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link href={`/products/${p.slug}`} onClick={close} className="line-clamp-2 text-sm leading-snug font-semibold hover:text-brand">
                          {p.name}
                        </Link>
                        <button onClick={() => actions.remove(p.slug)} className="shrink-0 p-1 text-muted hover:text-brand" aria-label={`Remove ${p.name}`}>
                          <TrashIcon width={16} height={16} />
                        </button>
                      </div>
                      {p.size && <p className="text-xs text-muted">{p.size}</p>}
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <QtyStepper small value={l.qty} onChange={(n) => actions.setQty(p.slug, n)} />
                        <p className="text-right">
                          <span className="block text-sm font-bold">{inr(p.price * l.qty)}</span>
                          <span className="text-[11px] text-muted line-through">{inr(p.mrp * l.qty)}</span>
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {cart.length > 0 && suggestions.length > 0 && (
            <div className="mt-6">
              <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-muted uppercase">Pairs well with</p>
              <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-2">
                {suggestions.map((p) => (
                  <div key={p.slug} className="w-32 shrink-0 rounded-2xl bg-white p-2">
                    <div className="relative aspect-square overflow-hidden rounded-xl bg-ink-2">
                      <Image src={p.image} alt={p.name} fill sizes="128px" className="object-cover" />
                    </div>
                    <p className="mt-2 line-clamp-1 text-xs font-semibold">{p.name}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-xs font-bold">{inr(p.price)}</span>
                      <button
                        onClick={() => actions.addToCart(p.slug)}
                        className="grid h-7 w-7 place-items-center rounded-full bg-ink text-white hover:bg-brand"
                        aria-label={`Add ${p.name}`}
                      >
                        <PlusIcon width={14} height={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-black/10 bg-white px-5 py-4">
            {coupon ? (
              <div className="mb-3 flex items-center justify-between rounded-xl border border-dashed border-brand/50 bg-brand-soft px-3 py-2 text-sm">
                <span>
                  <b className="text-brand">{coupon}</b> applied · −{inr(t.discount)}
                </span>
                <button onClick={() => actions.removeCoupon()} className="text-xs font-semibold underline">Remove</button>
              </div>
            ) : (
              <form
                className="mb-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  const ok = actions.applyCoupon(code);
                  setCodeMsg(ok ? { ok, text: "Coupon applied!" } : { ok, text: "Invalid code. Try BOLD10" });
                  if (ok) setCode("");
                }}
              >
                <div className="flex gap-2">
                  <input
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Coupon code"
                    className="min-w-0 flex-1 rounded-full border border-black/15 px-4 py-2 text-sm uppercase outline-none focus:border-brand"
                  />
                  <button className="rounded-full border border-ink px-4 text-sm font-semibold hover:bg-ink hover:text-white">Apply</button>
                </div>
                {codeMsg && <p className={`mt-1 pl-4 text-xs ${codeMsg.ok ? "text-green-700" : "text-brand"}`}>{codeMsg.text}</p>}
              </form>
            )}
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-muted"><span>MRP</span><span className="line-through">{inr(t.mrp)}</span></div>
              <div className="flex justify-between"><span>Subtotal</span><span>{inr(t.subtotal)}</span></div>
              {t.discount > 0 && <div className="flex justify-between text-brand"><span>Coupon</span><span>−{inr(t.discount)}</span></div>}
              <div className="flex justify-between pt-1 text-base font-bold"><span>Total</span><span>{inr(t.subtotal - t.discount)}</span></div>
              <p className="text-xs font-medium text-green-700">You save {inr(t.savings)} on this order</p>
            </div>
            <Link
              href="/checkout"
              onClick={close}
              className="group mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 text-sm font-semibold text-white transition hover:bg-brand"
            >
              Checkout <ArrowIcon width={18} height={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}

/* ───────────────────────── Quick view ───────────────────────── */
function QuickView() {
  const slug = useStore((s) => s.quickView);
  const wished = useStore((s) => (slug ? s.wishlist.includes(slug) : false));
  const p = slug ? getProduct(slug) : null;
  const [qty, setQty] = useState(1);
  const [lastSlug, setLastSlug] = useState(slug);
  if (slug !== lastSlug) {
    setLastSlug(slug);
    setQty(1);
  }
  const close = useMemo(() => () => actions.quickView(null), []);
  useLockScroll(!!p);
  useEsc(!!p, close);

  return (
    <div className={`fixed inset-0 z-[75] grid place-items-center p-4 ${p ? "" : "pointer-events-none"}`} aria-hidden={!p}>
      <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${p ? "opacity-100" : "opacity-0"}`} onClick={close} />
      {p && (
        <div role="dialog" aria-label={p.name} className="toast-in relative grid max-h-[90vh] w-full max-w-4xl overflow-hidden overflow-y-auto rounded-3xl bg-cream md:grid-cols-2">
          <button onClick={close} className="absolute top-3 right-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow" aria-label="Close">
            <CloseIcon />
          </button>
          <div className="photo-vignette relative aspect-[4/5] bg-ink-2 md:aspect-auto">
            <Image src={p.image} alt={p.name} fill sizes="(max-width: 768px) 100vw, 450px" className="object-cover" />
          </div>
          <div className="flex flex-col p-6 md:p-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-brand uppercase">{p.badge ?? (p.category === "hair" ? "Hair Care" : p.category)}</p>
            <h3 className="mt-2 font-display text-3xl leading-tight">{p.name}</h3>
            <p className="mt-1 text-sm text-muted">{p.line}{p.size ? ` · ${p.size}` : ""}</p>
            <p className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-bold">{inr(p.price)}</span>
              <span className="text-muted line-through">{inr(p.mrp)}</span>
              <span className="rounded-full bg-brand-soft px-2 py-0.5 text-xs font-bold text-brand">{pctOff(p.price, p.mrp)}% OFF</span>
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/80">{p.description}</p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {p.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-[13px]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /> {b}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
              <QtyStepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(10, n)))} />
              <button
                onClick={() => {
                  actions.addToCart(p.slug, qty, { open: true });
                  close();
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand"
              >
                <BagIcon width={18} height={18} /> Add to bag
              </button>
              <button
                onClick={() => actions.toggleWishlist(p.slug)}
                className={`grid h-12 w-12 place-items-center rounded-full border ${wished ? "border-brand bg-brand text-white" : "border-black/15"}`}
                aria-label="Toggle wishlist"
              >
                <HeartIcon filled={wished} />
              </button>
            </div>
            <Link href={`/products/${p.slug}`} onClick={close} className="mt-4 text-sm font-semibold underline underline-offset-4 hover:text-brand">
              View full details →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

/* ───────────────────────── Search ───────────────────────── */
const POPULAR = ["Face wash", "Keratin", "Foundation", "Tan", "Serum", "Lipstick"];

function SearchOverlay() {
  const open = useStore((s) => s.searchOpen);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const close = useMemo(() => () => actions.openSearch(false), []);
  useLockScroll(open);
  useEsc(open, close);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return PRODUCTS.filter((p) => p.badge === "Bestseller").slice(0, 6);
    return PRODUCTS.filter((p) => {
      const hay = `${p.name} ${p.line} ${p.category} ${p.benefits.join(" ")} ${p.concerns.join(" ")}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    }).slice(0, 8);
  }, [q]);

  const go = (slug: string) => {
    close();
    setQ("");
    router.push(`/products/${slug}`);
  };

  return (
    <div className={`fixed inset-0 z-[80] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div className={`absolute inset-0 bg-ink/70 backdrop-blur-md transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} onClick={close} />
      <div
        role="dialog"
        aria-label="Search"
        className={`relative mx-auto mt-[8vh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-3xl bg-cream shadow-2xl transition-all duration-300 ${
          open ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"
        }`}
      >
        <div className="flex items-center gap-3 border-b border-black/10 px-5">
          <SearchIcon className="text-brand" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(results.length - 1, a + 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
              if (e.key === "Enter" && results[active]) go(results[active].slug);
            }}
            placeholder="Search face wash, keratin, mascara…"
            className="h-16 flex-1 bg-transparent text-lg outline-none placeholder:text-muted"
          />
          <button onClick={close} className="rounded-lg border border-black/10 px-2 py-1 text-xs text-muted">ESC</button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-3">
          {!q && (
            <div className="flex flex-wrap gap-2 px-2 pt-1 pb-3">
              {POPULAR.map((t) => (
                <button key={t} onClick={() => setQ(t)} className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-medium hover:border-brand hover:text-brand">
                  {t}
                </button>
              ))}
            </div>
          )}
          <p className="px-2 pb-2 text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
            {q ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Bestsellers"}
          </p>
          {results.length === 0 && <p className="px-2 py-8 text-center text-muted">No products match “{q}”.</p>}
          <ul>
            {results.map((p, i) => (
              <li key={p.slug}>
                <button
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(p.slug)}
                  className={`flex w-full items-center gap-4 rounded-2xl p-2 text-left transition ${i === active ? "bg-white shadow-sm" : ""}`}
                >
                  <span className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-ink-2">
                    <Image src={p.image} alt="" fill sizes="48px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{p.name}</span>
                    <span className="block truncate text-xs text-muted">{p.line}</span>
                  </span>
                  <span className="text-sm font-bold">{inr(p.price)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Toasts ───────────────────────── */
function Toasts() {
  const toasts = useStore((s) => s.toasts);
  return (
    <div className="pointer-events-none fixed bottom-4 left-1/2 z-[90] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 sm:right-6 sm:left-auto sm:translate-x-0" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast-in pointer-events-auto flex items-center gap-3 rounded-2xl bg-ink p-3 pr-4 text-white shadow-2xl">
          {t.image ? (
            <span className="relative h-12 w-10 shrink-0 overflow-hidden rounded-lg">
              <Image src={t.image} alt="" fill sizes="40px" className="object-cover" />
            </span>
          ) : (
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand">✓</span>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">{t.title}</p>
            {t.body && <p className="truncate text-xs text-white/70">{t.body}</p>}
          </div>
          {t.title.startsWith("Added") && (
            <button onClick={() => actions.openCart(true)} className="text-xs font-semibold text-brand-2 underline underline-offset-2">
              View bag
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export function Overlays() {
  return (
    <>
      <CartDrawer />
      <QuickView />
      <SearchOverlay />
      <Toasts />
    </>
  );
}
