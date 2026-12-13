"use client";

import { useSyncExternalStore } from "react";
import { COUPONS, getProduct } from "./products";

export type CartLine = { slug: string; qty: number };
export type Toast = { id: number; title: string; body?: string; image?: string };

type State = {
  cart: CartLine[];
  wishlist: string[];
  recent: string[];
  coupon: string | null;
  // UI (not persisted)
  cartOpen: boolean;
  searchOpen: boolean;
  quickView: string | null;
  toasts: Toast[];
};

const KEY = "beb-store-v1";

const EMPTY: State = {
  cart: [],
  wishlist: [],
  recent: [],
  coupon: null,
  cartOpen: false,
  searchOpen: false,
  quickView: null,
  toasts: [],
};

let state: State = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const saved = JSON.parse(raw) as Partial<State>;
      state = {
        ...EMPTY,
        cart: (saved.cart ?? []).filter((l) => getProduct(l.slug)),
        wishlist: (saved.wishlist ?? []).filter((s) => getProduct(s)),
        recent: (saved.recent ?? []).filter((s) => getProduct(s)),
        coupon: saved.coupon ?? null,
      };
    }
  } catch {
    /* storage unavailable — run in memory */
  }
}

function persist() {
  try {
    const { cart, wishlist, recent, coupon } = state;
    window.localStorage.setItem(KEY, JSON.stringify({ cart, wishlist, recent, coupon }));
  } catch {
    /* ignore */
  }
}

function set(patch: Partial<State> | ((s: State) => Partial<State>)) {
  load();
  const next = typeof patch === "function" ? patch(state) : patch;
  state = { ...state, ...next };
  persist();
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      const ui = state;
      load();
      state = { ...state, cartOpen: ui.cartOpen, searchOpen: ui.searchOpen, quickView: ui.quickView, toasts: ui.toasts };
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return state;
}

export function useStore<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(getSnapshot()),
    () => selector(EMPTY),
  );
}

let toastId = 0;

export const actions = {
  addToCart(slug: string, qty = 1, opts: { silent?: boolean; open?: boolean } = {}) {
    const p = getProduct(slug);
    if (!p) return;
    set((s) => {
      const existing = s.cart.find((l) => l.slug === slug);
      const cart = existing
        ? s.cart.map((l) => (l.slug === slug ? { ...l, qty: Math.min(10, l.qty + qty) } : l))
        : [...s.cart, { slug, qty }];
      return { cart, cartOpen: opts.open ?? s.cartOpen };
    });
    if (!opts.silent) actions.toast({ title: "Added to bag", body: p.name, image: p.image });
  },
  addMany(slugs: string[]) {
    slugs.forEach((s) => actions.addToCart(s, 1, { silent: true }));
    actions.toast({ title: `${slugs.length} products added`, body: "Your ritual is in the bag ✨" });
    set({ cartOpen: true });
  },
  setQty(slug: string, qty: number) {
    set((s) => ({
      cart: qty <= 0 ? s.cart.filter((l) => l.slug !== slug) : s.cart.map((l) => (l.slug === slug ? { ...l, qty: Math.min(10, qty) } : l)),
    }));
  },
  remove(slug: string) {
    set((s) => ({ cart: s.cart.filter((l) => l.slug !== slug) }));
  },
  clearCart() {
    set({ cart: [], coupon: null });
  },
  toggleWishlist(slug: string) {
    const p = getProduct(slug);
    const has = state.wishlist.includes(slug);
    set((s) => ({ wishlist: has ? s.wishlist.filter((x) => x !== slug) : [slug, ...s.wishlist] }));
    if (p) actions.toast({ title: has ? "Removed from wishlist" : "Saved to wishlist ♥", body: p.name, image: p.image });
  },
  viewed(slug: string) {
    set((s) => ({ recent: [slug, ...s.recent.filter((x) => x !== slug)].slice(0, 8) }));
  },
  applyCoupon(code: string): boolean {
    const c = code.trim().toUpperCase();
    if (!COUPONS[c]) return false;
    set({ coupon: c });
    return true;
  },
  removeCoupon() {
    set({ coupon: null });
  },
  openCart(open = true) {
    set({ cartOpen: open });
  },
  openSearch(open = true) {
    set({ searchOpen: open });
  },
  quickView(slug: string | null) {
    set({ quickView: slug });
  },
  toast(t: Omit<Toast, "id">) {
    const id = ++toastId;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { ...t, id }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })), 2800);
  },
};

export function cartTotals(cart: CartLine[], coupon: string | null) {
  let subtotal = 0;
  let mrp = 0;
  let count = 0;
  for (const l of cart) {
    const p = getProduct(l.slug);
    if (!p) continue;
    subtotal += p.price * l.qty;
    mrp += p.mrp * l.qty;
    count += l.qty;
  }
  const discount = coupon && COUPONS[coupon] ? Math.round(subtotal * COUPONS[coupon]) : 0;
  return { subtotal, mrp, count, discount, savings: mrp - subtotal + discount };
}
