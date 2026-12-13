"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { CATEGORIES } from "@/lib/products";

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-brand/30 blur-[120px]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pt-16 pb-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <span className="text-[56px]"><Logo tone="light" tagline /></span>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Professional-grade skincare, makeup and keratin hair care — made to be bold.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-white/40 uppercase">Shop</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link className="text-white/80 hover:text-brand-2" href="/shop">All products</Link></li>
            {CATEGORIES.map((c) => (
              <li key={c.id}><Link className="text-white/80 hover:text-brand-2" href={`/shop?c=${c.id}`}>{c.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-white/40 uppercase">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link className="text-white/80 hover:text-brand-2" href="/#ritual">Salon hair ritual</Link></li>
            <li><Link className="text-white/80 hover:text-brand-2" href="/#quiz">Find your match</Link></li>
            <li><Link className="text-white/80 hover:text-brand-2" href="/wishlist">Wishlist</Link></li>
            <li><Link className="text-white/80 hover:text-brand-2" href="/checkout">Checkout</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-white/40 uppercase">Join the Bold list</p>
          <p className="mt-4 text-sm text-white/60">New launches, salon tips and members-only offers.</p>
          {done ? (
            <p className="fade-up mt-4 rounded-2xl bg-white/10 px-4 py-3 text-sm">You&apos;re on the list ✨ Use <b className="text-brand-2">BOLD10</b> on your first order.</p>
          ) : (
            <form
              className="mt-4 flex overflow-hidden rounded-full border border-white/20 focus-within:border-brand-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes("@")) setDone(true);
              }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-white/40"
              />
              <button className="bg-brand px-5 text-sm font-semibold transition hover:bg-brand-2">Join</button>
            </form>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-white/40 sm:flex-row sm:px-6">
          <p>© 2026 BEB — Bold Elegant Beauty. All rights reserved.</p>
          <p>Paraben-free hair care · Suits all skin types</p>
        </div>
      </div>
    </footer>
  );
}
