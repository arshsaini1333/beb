"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getProduct } from "@/lib/products";
import { actions } from "@/lib/store";
import { inr } from "@/lib/format";
import { ArrowIcon, BagIcon, LeafIcon, SparkIcon } from "../Icons";
import { Counter, Magnetic, SplitText } from "../fx";

const SPOT = ["keratin-shampoo", "waterproof-foundation", "vitamin-c-face-wash", "anti-frizz-hair-serum", "makeup-fixer", "matte-liquid-lipstick"].map((s) => getProduct(s)!);

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [m, setM] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % SPOT.length), 4500);
    return () => clearInterval(t);
  }, [paused]);

  const p = SPOT[i];
  const prevP = SPOT[(i - 1 + SPOT.length) % SPOT.length];
  const nextP = SPOT[(i + 1) % SPOT.length];

  return (
    <section
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        setM({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      }}
      className="relative isolate overflow-hidden bg-white"
    >
      {/* soft ambient blush */}
      <div className="absolute -top-40 -right-40 -z-10 h-[700px] w-[700px] rounded-full bg-brand-soft blur-[60px]" />
      <div
        className="absolute -z-10 h-[420px] w-[420px] rounded-full blur-[110px] transition-colors duration-1000"
        style={{ background: p.accent, opacity: 0.18, right: `${18 + m.x * 6}%`, top: `${22 + m.y * 6}%` }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-12 pb-16 sm:px-6 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-24">
        <div className="relative z-10">
          <p className="fade-up inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.24em] text-brand uppercase">
            <span className="h-px w-10 bg-brand" /> The new standard of beauty
          </p>
          <h1 className="mt-6 font-display text-[clamp(3.2rem,8.5vw,7.2rem)] leading-[0.9] tracking-[-0.02em] text-ink">
            <SplitText text="Bold." className="block" />
            <span className="block">
              <SplitText text="Elegant." className="italic text-gradient" delay={150} />
            </span>
            <SplitText text="Beauty." className="block" delay={300} />
          </h1>
          <p className="fade-up mt-7 max-w-md text-[15px] leading-relaxed text-muted sm:text-base" style={{ animationDelay: "500ms" }}>
            Salon-grade keratin rituals, brightening skincare and long-wear makeup — crafted for those who refuse to blend in.
          </p>
          <div className="fade-up mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "650ms" }}>
            <Magnetic>
              <Link href="/shop" className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-ink py-4 pr-4 pl-8 text-[13px] font-semibold tracking-[0.12em] text-white uppercase">
                <span className="absolute inset-0 translate-y-full rounded-full bg-brand transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-y-0" />
                <span className="relative">Shop the collection</span>
                <span className="relative grid h-9 w-9 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-[-45deg]">
                  <ArrowIcon width={16} height={16} />
                </span>
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/#quiz" className="group flex items-center gap-2 px-2 py-4 text-[13px] font-semibold tracking-[0.12em] uppercase">
                <span className="relative">
                  Find your match
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-100 bg-ink transition-transform duration-500 group-hover:origin-left group-hover:scale-x-0" />
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-brand transition-transform delay-200 duration-500 group-hover:scale-x-100" />
                </span>
              </Link>
            </Magnetic>
          </div>

          <dl className="fade-up mt-14 grid max-w-md grid-cols-3 border-t border-line pt-6" style={{ animationDelay: "800ms" }}>
            {[
              { n: 25, s: "", l: "Essentials" },
              { n: 7, s: "", l: "Step hair ritual" },
              { n: 100, s: "%", l: "Paraben-free hair care" },
            ].map((d) => (
              <div key={d.l} className="border-l border-line pl-4 first:border-l-0 first:pl-0">
                <dt className="font-display text-4xl text-ink"><Counter to={d.n} suffix={d.s} /></dt>
                <dd className="mt-1 text-[11px] leading-tight tracking-wide text-muted">{d.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Stage */}
        <div className="relative mx-auto h-[480px] w-full max-w-[540px] sm:h-[600px]" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
          {/* rotating text ring */}
          <svg viewBox="0 0 200 200" className="animate-spin-slow absolute top-1/2 left-1/2 h-full w-full sm:h-[118%] sm:w-[118%] -translate-x-1/2 -translate-y-1/2 text-ink/25" aria-hidden>
            <defs>
              <path id="ring" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
            </defs>
            <text fontSize="7.2" letterSpacing="5.5" fill="currentColor" fontWeight="500">
              <textPath href="#ring">BOLD · ELEGANT · BEAUTY · BOLD · ELEGANT · BEAUTY · BOLD · ELEGANT · BEAUTY ·</textPath>
            </text>
          </svg>

          {/* side peeks */}
          {[prevP, nextP].map((sp, k) => (
            <button
              key={`${sp.slug}-${k}`}
              onClick={() => setI((x) => (k === 0 ? (x - 1 + SPOT.length) % SPOT.length : (x + 1) % SPOT.length))}
              aria-label={k === 0 ? "Previous product" : "Next product"}
              className={`absolute top-1/2 hidden aspect-[3/4] w-[26%] overflow-hidden rounded-full border-4 border-white shadow-luxe transition-all duration-700 sm:block ${
                k === 0 ? "left-0" : "right-0"
              }`}
              style={{ transform: `translateY(calc(-50% + ${(k === 0 ? 70 : -70) + m.y * 20}px)) translateX(${m.x * (k === 0 ? 16 : -16)}px)` }}
            >
              <Image src={sp.image} alt="" fill sizes="140px" className="object-cover" />
            </button>
          ))}

          {/* main arch */}
          <div
            className="absolute top-1/2 left-1/2 aspect-[3/4.2] w-[60%] overflow-hidden rounded-t-full rounded-b-[40px] border-[6px] border-white bg-sand shadow-[0_60px_100px_-40px_rgba(179,18,95,0.55)]"
            style={{ transform: `translate(calc(-50% + ${m.x * -18}px), calc(-50% + ${m.y * -18}px))` }}
          >
            {SPOT.map((sp, k) => (
              <Image
                key={sp.slug}
                src={sp.image}
                alt={sp.name}
                fill
                priority={k === 0}
                sizes="(max-width: 640px) 60vw, 340px"
                className={`object-cover transition-all duration-[1100ms] ease-[cubic-bezier(.2,.8,.2,1)] ${k === i ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
              />
            ))}
          </div>

          {/* floating chips */}
          <div className="animate-float absolute top-[10%] left-[4%] z-10 flex items-center gap-2 rounded-full border border-white bg-white/80 px-4 py-2.5 text-xs font-semibold shadow-luxe backdrop-blur-xl" style={{ transform: `translate(${m.x * 30}px, ${m.y * 30}px)` }}>
            <LeafIcon width={16} height={16} className="text-brand" /> Paraben-free hair care
          </div>
          <div className="animate-float absolute top-[22%] right-[2%] z-10 flex items-center gap-2 rounded-full border border-white bg-white/80 px-4 py-2.5 text-xs font-semibold shadow-luxe backdrop-blur-xl" style={{ animationDelay: "1.5s", transform: `translate(${m.x * -26}px, ${m.y * 26}px)` }}>
            <SparkIcon width={16} height={16} className="text-brand" /> Salon grade
          </div>

          {/* info card */}
          <div key={p.slug} className="toast-in absolute bottom-2 left-1/2 z-20 flex w-[290px] -translate-x-1/2 items-center gap-3 rounded-[22px] border border-white bg-white/85 p-3 pr-4 shadow-luxe backdrop-blur-xl">
            <span className="relative h-14 w-12 shrink-0 overflow-hidden rounded-xl">
              <Image src={p.image} alt="" fill sizes="48px" className="object-cover" />
            </span>
            <Link href={`/products/${p.slug}`} className="min-w-0 flex-1">
              <span className="block text-[9px] font-semibold tracking-[0.2em] text-brand uppercase">{p.badge ?? "Featured"}</span>
              <span className="block truncate text-sm font-semibold hover:text-brand">{p.name}</span>
              <span className="text-sm text-muted">{inr(p.price)}</span>
            </Link>
            <button onClick={() => actions.addToCart(p.slug)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-white transition hover:scale-110 hover:bg-brand" aria-label={`Add ${p.name} to bag`}>
              <BagIcon width={16} height={16} />
            </button>
          </div>

          <div className="absolute -bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-1.5">
            {SPOT.map((sp, k) => (
              <button
                key={sp.slug}
                onClick={() => setI(k)}
                aria-label={`Show ${sp.name}`}
                className={`h-1 rounded-full transition-all duration-500 ${k === i ? "w-10 bg-brand" : "w-3 bg-ink/15 hover:bg-ink/40"}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-6 hidden items-center gap-3 text-[10px] font-semibold tracking-[0.3em] text-muted uppercase lg:flex">
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <span className="animate-float absolute inset-x-0 top-0 h-4 bg-brand" />
        </span>
        Scroll
      </div>
    </section>
  );
}
