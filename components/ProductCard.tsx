"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Product } from "@/lib/products";
import { actions, useStore } from "@/lib/store";
import { inr, pctOff } from "@/lib/format";
import { BagIcon, EyeIcon, HeartIcon, PlusIcon } from "./Icons";

export function ProductCard({ product: p, priority = false, tone = "light" }: { product: Product; priority?: boolean; tone?: "light" | "dark" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, rx: 0, ry: 0 });
  const [heartPop, setHeartPop] = useState(false);
  const [added, setAdded] = useState(false);
  const wished = useStore((s) => s.wishlist.includes(p.slug));
  const dark = tone === "dark";

  const add = () => {
    actions.addToCart(p.slug);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div
      ref={ref}
      className="group relative [perspective:1200px]"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        setSpot({ x: px * 100, y: py * 100, rx: (py - 0.5) * -4, ry: (px - 0.5) * 5 });
      }}
      onPointerLeave={() => setSpot({ x: 50, y: 50, rx: 0, ry: 0 })}
    >
      <div className="transition-transform duration-500 ease-out" style={{ transform: `rotateX(${spot.rx}deg) rotateY(${spot.ry}deg)` }}>
        {/* Frame */}
        <div className={`relative overflow-hidden rounded-[26px] p-2 transition-all duration-500 ${dark ? "bg-white/5" : "bg-white shadow-luxe group-hover:shadow-[0_40px_80px_-35px_rgba(179,18,95,0.45)]"}`}>
          <Link
            href={`/products/${p.slug}`}
            data-cursor="View"
            className="photo-vignette relative block aspect-[4/5] overflow-hidden rounded-[20px] bg-sand"
          >
            <Image
              src={p.image}
              alt={`BEB ${p.name}`}
              fill
              priority={priority}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.09]"
            />
            <span
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.3), transparent 45%)` }}
            />
          </Link>

          {/* badges */}
          <div className="pointer-events-none absolute top-4 left-4 flex flex-col items-start gap-1.5">
            {p.badge && (
              <span className="rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-semibold tracking-[0.14em] text-ink uppercase backdrop-blur">{p.badge}</span>
            )}
          </div>

          <button
            onClick={() => {
              actions.toggleWishlist(p.slug);
              setHeartPop(true);
              setTimeout(() => setHeartPop(false), 400);
            }}
            className={`absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 backdrop-blur transition duration-300 hover:scale-110 ${
              wished ? "text-brand" : "text-ink sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
            } ${heartPop ? "pop" : ""}`}
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wished}
          >
            <HeartIcon filled={wished} width={17} height={17} />
          </button>

          {/* slide-up action bar */}
          <div className="absolute inset-x-4 bottom-4 hidden translate-y-[calc(100%+1rem)] gap-2 transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-y-0 sm:flex">
            <button
              onClick={add}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-[12px] font-semibold tracking-[0.1em] uppercase transition ${
                added ? "bg-brand text-white" : "bg-white/95 text-ink backdrop-blur hover:bg-ink hover:text-white"
              }`}
            >
              {added ? "✓ Added" : (<><BagIcon width={15} height={15} /> Add to bag</>)}
            </button>
            <button
              onClick={() => actions.quickView(p.slug)}
              className="grid w-11 place-items-center rounded-full bg-white/95 text-ink backdrop-blur transition hover:bg-ink hover:text-white"
              aria-label={`Quick view ${p.name}`}
            >
              <EyeIcon width={17} height={17} />
            </button>
          </div>
        </div>

        {/* Text */}
        <div className="px-1 pt-4">
          <div className="flex items-center gap-2 text-[10px] font-medium tracking-[0.18em] text-muted uppercase">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.accent }} />
            {p.category === "hair" ? "Hair Care" : p.category}
            {p.size ? <span className="opacity-60">· {p.size}</span> : null}
          </div>
          <Link
            href={`/products/${p.slug}`}
            className={`mt-1.5 line-clamp-2 block min-h-[2.7em] text-[15px] leading-snug font-medium transition-colors hover:text-brand ${dark ? "text-white" : "text-ink"}`}
          >
            {p.name}
          </Link>
          <div className="mt-2 flex items-center justify-between">
            <p className="flex items-baseline gap-2">
              <span className={`text-[16px] font-semibold ${dark ? "text-white" : ""}`}>{inr(p.price)}</span>
              <span className="text-[12px] text-muted line-through">{inr(p.mrp)}</span>
              <span className="text-[11px] font-semibold text-brand">{pctOff(p.price, p.mrp)}% off</span>
            </p>
            <button
              onClick={add}
              className={`grid h-9 w-9 place-items-center rounded-full transition active:scale-90 sm:hidden ${added ? "bg-brand text-white" : "bg-ink text-white"}`}
              aria-label={`Add ${p.name} to bag`}
            >
              {added ? "✓" : <PlusIcon width={16} height={16} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
