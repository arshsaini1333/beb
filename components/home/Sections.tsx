"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, HAIR_RITUAL, PRODUCTS, getProduct, type Category, type Concern, type Product } from "@/lib/products";
import { actions, useStore } from "@/lib/store";
import { inr } from "@/lib/format";
import { ProductCard } from "../ProductCard";
import { Reveal } from "../Reveal";
import { ArrowIcon, BagIcon, LeafIcon, ShieldIcon, SparkIcon, TruckIcon } from "../Icons";
import { Magnetic, Parallax, ScrollHighlight, SplitText } from "../fx";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* ───────── Section heading ───────── */
function Heading({ kicker, title, sub, center, light }: { kicker: string; title: string; sub?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Reveal>
        <p className={`inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.24em] uppercase ${light ? "text-brand-2" : "text-brand"}`}>
          <span className={`h-px w-8 ${light ? "bg-brand-2" : "bg-brand"}`} /> {kicker}
        </p>
      </Reveal>
      <SplitText as="h2" text={title} className={`mt-4 block font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] tracking-[-0.01em] ${light ? "text-white" : "text-ink"}`} />
      {sub && (
        <Reveal delay={150}>
          <p className={`mt-5 text-[15px] leading-relaxed ${light ? "text-white/60" : "text-muted"}`}>{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ───────── Marquee ───────── */
function MarqueeRow({ words, rev }: { words: string[]; rev?: boolean }) {
  return (
    <div className={`${rev ? "animate-marquee-rev" : "animate-marquee"} flex w-max gap-8 whitespace-nowrap`}>
      {[...words, ...words].map((w, i) => (
        <span key={i} className="flex items-center gap-8 font-display text-[clamp(2rem,4.5vw,3.6rem)] leading-none">
          <span className={i % 2 ? "text-outline text-ink" : "italic text-ink"}>{w}</span>
          <span className="text-2xl text-brand">✦</span>
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  const a = ["Bold", "Elegant", "Beauty", "Keratin Smooth", "HD Coverage", "Tan Free"];
  const b = ["Salon Grade", "Paraben Free", "Glow Daily", "Long Wear", "All Skin Types", "Made Bold"];
  const Row = MarqueeRow;
  return (
    <div className="marquee-wrap space-y-3 overflow-hidden border-y border-line bg-white py-8">
      <Row words={a} />
      <Row words={b} rev />
    </div>
  );
}

/* ───────── Categories ───────── */
const CAT_IMG: Record<Category, string> = {
  skincare: "vitamin-c-face-wash",
  makeup: "waterproof-foundation",
  hair: "keratin-treatment",
  body: "body-lotion",
};

export function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Heading kicker="Shop by category" title="Curated for every ritual" />
        <Reveal>
          <Link href="/shop" className="group inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] uppercase">
            View all <span className="grid h-10 w-10 place-items-center rounded-full border border-ink transition group-hover:border-brand group-hover:bg-brand group-hover:text-white"><ArrowIcon width={16} height={16} /></span>
          </Link>
        </Reveal>
      </div>
      <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {CATEGORIES.map((c, idx) => {
          const p = getProduct(CAT_IMG[c.id])!;
          const count = PRODUCTS.filter((x) => x.category === c.id).length;
          return (
            <Reveal key={c.id} delay={idx * 100} className={idx % 2 ? "lg:mt-16" : ""}>
              <Link href={`/shop?c=${c.id}`} className="group block" data-cursor="Explore">
                <span className="relative block aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[28px] bg-sand">
                  <Parallax speed={0.06} className="absolute -inset-y-8 inset-x-0">
                    <Image src={p.image} alt={c.label} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-110" />
                  </Parallax>
                  <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" />
                  <span className="absolute top-1/2 left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 scale-50 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                    <ArrowIcon width={20} height={20} className="-rotate-45" />
                  </span>
                </span>
                <span className="mt-5 flex items-baseline justify-between gap-2 px-1">
                  <span className="font-display text-2xl transition-colors group-hover:text-brand sm:text-3xl">{c.label}</span>
                  <span className="text-xs text-muted">0{idx + 1}</span>
                </span>
                <span className="block px-1 text-sm text-muted">{c.blurb} · {count} products</span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ───────── Statement ───────── */
export function Statement() {
  return (
    <section className="bg-blush">
      <div className="mx-auto max-w-5xl px-4 py-28 text-center sm:px-6">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.24em] text-brand uppercase">The BEB philosophy</p>
        </Reveal>
        <ScrollHighlight
          className="mt-8 font-display text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.2]"
          text="Beauty isn't about blending in. It's about *bold choices, *elegant rituals and formulas that work as hard as you do — from the salon chair to your everyday mirror."
        />
      </div>
    </section>
  );
}

/* ───────── Horizontal scroll showcase ───────── */
export function Showcase() {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [desk, setDesk] = useState(false);
  const [dist, setDist] = useState(0);
  const [x, setX] = useState(0);
  const items = PRODUCTS.filter((p) => p.badge).slice(0, 10);

  useIsoLayoutEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const measure = () => {
      setDesk(mq.matches);
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    if (!desk) return;
    const onScroll = () => {
      const el = outer.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const k = Math.min(1, Math.max(0, -r.top / total));
      setX(k * dist);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [desk, dist]);

  return (
    <section ref={outer} className="relative bg-ink text-white" style={desk ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className={desk ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-20"}>
        <div className="mx-auto mb-10 flex w-full max-w-7xl items-end justify-between gap-6 px-4 sm:px-6">
          <Heading light kicker="Most loved" title="The BEB edit" />
          <div className="hidden w-48 lg:block">
            <div className="h-px bg-white/15">
              <div className="h-px bg-brand-2" style={{ width: `${dist ? (x / dist) * 100 : 0}%` }} />
            </div>
            <p className="mt-2 text-right text-[11px] tracking-[0.2em] text-white/40 uppercase">Scroll to explore</p>
          </div>
        </div>
        <div className={desk ? "" : "no-scrollbar overflow-x-auto"}>
          <div ref={track} className="flex w-max gap-6 px-4 sm:px-6 lg:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]" style={desk ? { transform: `translate3d(${-x}px,0,0)` } : undefined}>
            {items.map((p, i) => (
              <div key={p.slug} className="w-[68vw] shrink-0 sm:w-[300px]" style={desk ? { transform: `translateY(${i % 2 ? 40 : 0}px)` } : undefined}>
                <ProductCard product={p} tone="dark" />
              </div>
            ))}
            <Link href="/shop" className="group grid w-[68vw] shrink-0 place-items-center rounded-[26px] border border-white/15 sm:w-[300px]" data-cursor="Shop">
              <span className="text-center">
                <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-45deg]">
                  <ArrowIcon width={26} height={26} />
                </span>
                <span className="mt-6 block font-display text-3xl">View all</span>
                <span className="text-sm text-white/50">25 essentials</span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Tabbed products ───────── */
const TABS: { id: string; label: string; filter: (p: Product) => boolean }[] = [
  { id: "skin", label: "Skincare", filter: (p) => p.category === "skincare" },
  { id: "makeup", label: "Makeup", filter: (p) => p.category === "makeup" },
  { id: "hair", label: "Hair", filter: (p) => p.category === "hair" },
  { id: "glow", label: "Glow edit", filter: (p) => p.concerns.includes("glow") },
];

export function TabbedProducts() {
  const [tab, setTab] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const list = PRODUCTS.filter(TABS[tab].filter).slice(0, 8);

  useIsoLayoutEffect(() => {
    const el = refs.current[tab];
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  }, [tab]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="flex flex-col items-center text-center">
        <Heading center kicker="Shop the range" title="Find your new favourites" />
        <div className="relative mt-10 inline-flex rounded-full border border-line bg-sand p-1.5" role="tablist">
          <span className="absolute top-1.5 bottom-1.5 rounded-full bg-ink shadow-lg transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)]" style={pill} />
          {TABS.map((t, k) => (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[k] = el;
              }}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={`relative z-10 rounded-full px-4 py-2.5 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-300 sm:px-6 ${tab === k ? "text-white" : "text-ink/60 hover:text-ink"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div key={tab} className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {list.map((p, i) => (
          <div key={p.slug} className="fade-up" style={{ animationDelay: `${i * 70}ms` }}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────── Face wash picker ───────── */
const WASHES = [
  { slug: "vitamin-c-face-wash", label: "Vitamin C", bg: "#8a1020", pitch: "Brighten & revive dull skin" },
  { slug: "turmeric-face-wash", label: "Turmeric", bg: "#b8860b", pitch: "Purify & get that natural glow" },
  { slug: "ubtan-face-wash", label: "Ubtan", bg: "#b5481b", pitch: "The traditional de-tan ritual" },
  { slug: "charcoal-face-wash", label: "Charcoal", bg: "#1f1d21", pitch: "Deep-clean oily, congested pores" },
];

export function FaceWashPicker() {
  const [i, setI] = useState(0);
  const w = WASHES[i];
  const p = getProduct(w.slug)!;
  return (
    <section className="px-3 py-8 sm:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[40px] text-white transition-colors duration-700" style={{ background: w.bg }}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(255,255,255,0.2),transparent_55%)]" />
        <span className="pointer-events-none absolute -bottom-10 -left-4 font-display text-[22vw] leading-none text-white/[0.06] italic lg:text-[16rem]">{w.label}</span>
        <div className="relative grid items-center gap-10 px-6 py-16 sm:px-12 md:grid-cols-2 lg:px-16 lg:py-20">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-white/70 uppercase">Pick your face wash</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02]">One wash. <i>Four</i> moods.</h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {WASHES.map((x, k) => (
                <button
                  key={x.slug}
                  onClick={() => setI(k)}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-[12px] font-semibold tracking-[0.08em] uppercase transition ${
                    k === i ? "border-white bg-white text-ink" : "border-white/30 hover:border-white"
                  }`}
                >
                  <span className="h-3 w-3 rounded-full ring-1 ring-white/60" style={{ background: x.bg }} />
                  {x.label}
                </button>
              ))}
            </div>
            <div key={w.slug} className="fade-up mt-8">
              <p className="text-2xl font-medium">{w.pitch}</p>
              <p className="mt-3 max-w-md text-white/75">{p.description}</p>
              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-3xl font-semibold">{inr(p.price)}</span>
                <span className="text-white/50 line-through">{inr(p.mrp)}</span>
                <span className="text-sm text-white/70">· {p.size}</span>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Magnetic>
                  <button onClick={() => actions.addToCart(p.slug)} className="flex items-center gap-2 rounded-full bg-white px-7 py-4 text-[12px] font-semibold tracking-[0.12em] text-ink uppercase transition hover:bg-ink hover:text-white">
                    <BagIcon width={16} height={16} /> Add to bag
                  </button>
                </Magnetic>
                <Link href={`/products/${p.slug}`} className="rounded-full border border-white/40 px-7 py-4 text-[12px] font-semibold tracking-[0.12em] uppercase hover:bg-white/10">
                  Details
                </Link>
              </div>
            </div>
          </div>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm">
            {WASHES.map((x, k) => {
              const prod = getProduct(x.slug)!;
              const off = k - i;
              return (
                <button
                  key={x.slug}
                  onClick={() => setI(k)}
                  aria-label={x.label}
                  className="absolute inset-0 overflow-hidden rounded-t-full rounded-b-[36px] border-[6px] border-white/20 shadow-2xl transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
                  style={{
                    zIndex: 10 - Math.abs(off),
                    opacity: Math.abs(off) > 1 ? 0 : off === 0 ? 1 : 0.5,
                    transform: `translateX(${off * 38}%) scale(${off === 0 ? 1 : 0.78}) rotate(${off * 6}deg)`,
                  }}
                >
                  <Image src={prod.image} alt={prod.name} fill sizes="(max-width: 768px) 90vw, 400px" className="object-cover" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Hair ritual stepper ───────── */
export function HairRitual() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const items = HAIR_RITUAL.map((r) => ({ ...r, p: getProduct(r.slug)! }));
  const total = items.reduce((a, r) => a + r.p.price, 0);
  const mrp = items.reduce((a, r) => a + r.p.mrp, 0);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setStep((s) => (s + 1) % items.length), 3400);
    return () => clearInterval(t);
  }, [auto, items.length]);

  const cur = items[step];

  return (
    <section id="ritual" className="scroll-mt-24 bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Heading kicker="The salon smoothening ritual" title="Seven steps to glass-smooth hair" sub="The complete BEB H-System, trusted by professionals — now at home. Tap any step to explore." />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.15fr]" onPointerEnter={() => setAuto(false)}>
          <ol className="relative min-w-0">
            {items.map((r, k) => (
              <li key={r.slug} className="border-b border-line first:border-t">
                <button
                  onClick={() => {
                    setStep(k);
                    setAuto(false);
                  }}
                  className="group relative flex w-full items-center gap-5 py-5 text-left"
                >
                  <span className={`font-display text-sm tabular-nums transition-colors ${k === step ? "text-brand" : "text-muted"}`}>0{k + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors ${k === step ? "text-brand" : "text-muted"}`}>{r.step}</span>
                    <span className={`block truncate font-display text-xl transition-all duration-500 sm:text-2xl ${k === step ? "translate-x-2 text-ink" : "text-ink/45 group-hover:text-ink/80"}`}>
                      {r.p.name}
                    </span>
                  </span>
                  <span className={`text-sm transition-colors ${k === step ? "text-ink" : "text-muted"}`}>{inr(r.p.price)}</span>
                  <span className="absolute bottom-[-1px] left-0 h-[2px] bg-brand transition-all duration-700" style={{ width: k === step ? "100%" : "0%" }} />
                </button>
              </li>
            ))}
          </ol>

          <div className="relative overflow-hidden rounded-[36px] bg-ink">
            <div className="relative aspect-[4/5] sm:aspect-square">
              {items.map((r, k) => (
                <Image
                  key={r.slug}
                  src={r.p.image}
                  alt={r.p.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className={`object-cover transition-all duration-[1000ms] ease-[cubic-bezier(.2,.8,.2,1)] ${k === step ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              <span className="absolute top-6 right-6 font-display text-7xl text-white/20 tabular-nums">0{step + 1}</span>
              <div key={cur.slug} className="fade-up absolute inset-x-0 bottom-0 p-6 text-white sm:p-10">
                <p className="text-[10px] font-semibold tracking-[0.24em] text-brand-2 uppercase">Step {step + 1} · {cur.step}</p>
                <p className="mt-2 font-display text-3xl sm:text-4xl">{cur.p.name}</p>
                <p className="mt-2 max-w-md text-white/75">{cur.note}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button onClick={() => actions.addToCart(cur.slug)} className="flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[12px] font-semibold tracking-[0.1em] text-ink uppercase transition hover:bg-brand hover:text-white">
                    <BagIcon width={15} height={15} /> Add · {inr(cur.p.price)}
                  </button>
                  <Link href={`/products/${cur.slug}`} className="rounded-full border border-white/30 px-6 py-3.5 text-[12px] font-semibold tracking-[0.1em] uppercase hover:bg-white/10">
                    Learn more
                  </Link>
                </div>
              </div>
            </div>
            {auto && <div key={`bar-${step}`} className="bar-in absolute top-0 left-0 h-1 w-full bg-brand-2" style={{ animationDuration: "3.4s", animationTimingFunction: "linear" }} />}
          </div>
        </div>

        <Reveal className="mt-12 flex flex-col items-center justify-between gap-6 rounded-[32px] bg-blush p-8 sm:flex-row">
          <div>
            <p className="font-display text-3xl">The complete 7-step ritual</p>
            <p className="mt-1 text-sm text-muted">
              <span className="text-xl font-semibold text-ink">{inr(total)}</span> <span className="line-through">{inr(mrp)}</span> · You save {inr(mrp - total)}
            </p>
          </div>
          <Magnetic>
            <button
              onClick={() => actions.addMany(HAIR_RITUAL.map((r) => r.slug))}
              className="shadow-glow flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-[12px] font-semibold tracking-[0.12em] text-white uppercase transition hover:bg-ink"
            >
              <BagIcon width={16} height={16} /> Add full ritual to bag
            </button>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Quiz ───────── */
type Goal = "skin" | "makeup" | "hair";
const GOALS: { id: Goal; label: string; sub: string; img: string }[] = [
  { id: "skin", label: "Glowing skin", sub: "Cleanse, brighten, de-tan", img: "face-pack" },
  { id: "makeup", label: "A flawless look", sub: "Base, eyes & lips that last", img: "platinum-primer" },
  { id: "hair", label: "Sleek, smooth hair", sub: "Keratin & anti-frizz", img: "anti-frizz-hair-serum" },
];
const CONCERNS: Record<Goal, { id: Concern; label: string }[]> = {
  skin: [
    { id: "tan", label: "Tan & uneven tone" },
    { id: "glow", label: "Dullness" },
    { id: "oily", label: "Oily skin & pores" },
    { id: "dry", label: "Dry, tight skin" },
  ],
  makeup: [
    { id: "longwear", label: "All-day staying power" },
    { id: "oily", label: "Shine control" },
    { id: "everyday", label: "Easy everyday routine" },
  ],
  hair: [
    { id: "frizz", label: "Frizz & waves" },
    { id: "damaged", label: "Damage & dryness" },
    { id: "everyday", label: "Daily care & shine" },
  ],
};
const GOAL_CATS: Record<Goal, Category[]> = { skin: ["skincare", "body"], makeup: ["makeup"], hair: ["hair"] };

export function Quiz() {
  const [goal, setGoal] = useState<Goal | null>(null);
  const [concern, setConcern] = useState<Concern | null>(null);
  const stage = !goal ? 0 : !concern ? 1 : 2;

  const picks = useMemo(() => {
    if (!goal || !concern) return [];
    return PRODUCTS.filter((p) => GOAL_CATS[goal].includes(p.category) && p.concerns.includes(concern)).slice(0, 4);
  }, [goal, concern]);

  const reset = () => {
    setGoal(null);
    setConcern(null);
  };

  return (
    <section id="quiz" className="scroll-mt-24 bg-sand py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Heading center kicker="30-second beauty match" title="Find your perfect match" sub="Two quick questions. One personalised BEB routine." />

        <div className="shadow-luxe mt-14 rounded-[36px] bg-white p-6 sm:p-12">
          <div className="mb-10 flex items-center gap-3">
            {["Goal", "Concern", "Your match"].map((s, k) => (
              <div key={s} className="flex-1">
                <div className="h-[3px] overflow-hidden rounded-full bg-line">
                  <div className="h-full bg-brand transition-all duration-700" style={{ width: stage >= k ? "100%" : "0%" }} />
                </div>
                <p className={`mt-2 text-[10px] font-semibold tracking-[0.2em] uppercase ${stage >= k ? "text-ink" : "text-muted"}`}>{s}</p>
              </div>
            ))}
          </div>

          {stage === 0 && (
            <div key="s0" className="fade-up">
              <p className="font-display text-3xl sm:text-4xl">What are you dreaming of?</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {GOALS.map((g) => {
                  const img = getProduct(g.img)!;
                  return (
                    <button key={g.id} onClick={() => setGoal(g.id)} className="group overflow-hidden rounded-[24px] border border-line text-left transition duration-500 hover:-translate-y-1 hover:border-brand hover:shadow-luxe">
                      <span className="relative block aspect-[4/3] overflow-hidden bg-sand">
                        <Image src={img.image} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      </span>
                      <span className="flex items-center justify-between p-5">
                        <span>
                          <span className="block font-display text-xl">{g.label}</span>
                          <span className="text-sm text-muted">{g.sub}</span>
                        </span>
                        <span className="grid h-10 w-10 place-items-center rounded-full border border-line transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                          <ArrowIcon width={16} height={16} />
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {stage === 1 && goal && (
            <div key="s1" className="fade-up">
              <button onClick={reset} className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase hover:text-brand">← Back</button>
              <p className="mt-3 font-display text-3xl sm:text-4xl">What&apos;s your biggest concern?</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {CONCERNS[goal].map((c, k) => (
                  <button
                    key={c.id}
                    onClick={() => setConcern(c.id)}
                    className="fade-up group flex items-center justify-between rounded-2xl border border-line px-6 py-5 text-left text-lg font-medium transition hover:border-brand hover:bg-blush"
                    style={{ animationDelay: `${k * 60}ms` }}
                  >
                    {c.label}
                    <ArrowIcon width={18} height={18} className="-translate-x-2 text-brand opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {stage === 2 && (
            <div key="s2" className="fade-up">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-brand uppercase">Your BEB match ✦</p>
                  <p className="mt-2 font-display text-3xl sm:text-4xl">{picks.length} essentials, chosen for you</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={reset} className="rounded-full border border-line px-6 py-3 text-[12px] font-semibold tracking-[0.1em] uppercase hover:border-ink">Retake</button>
                  {picks.length > 0 && (
                    <button onClick={() => actions.addMany(picks.map((p) => p.slug))} className="flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[12px] font-semibold tracking-[0.1em] text-white uppercase hover:bg-brand">
                      <BagIcon width={15} height={15} /> Add all · {inr(picks.reduce((a, p) => a + p.price, 0))}
                    </button>
                  )}
                </div>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
                {picks.map((p, i) => (
                  <div key={p.slug} className="fade-up" style={{ animationDelay: `${i * 90}ms` }}>
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ───────── Values ───────── */
export function Values() {
  const items = [
    { icon: SparkIcon, title: "Salon-grade formulas", body: "Professional treatments trusted by stylists." },
    { icon: LeafIcon, title: "Paraben-free hair care", body: "Our keratin range is free from parabens." },
    { icon: ShieldIcon, title: "Suits all skin types", body: "Gentle, everyday formulas for everyone." },
    { icon: TruckIcon, title: "Free shipping ₹999+", body: "Fast, carefully packed deliveries." },
  ];
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-16 sm:px-6 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 90} className="group border-line p-6 text-center sm:p-8 lg:border-l lg:first:border-l-0">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-blush text-brand transition-all duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
              <it.icon width={26} height={26} />
            </span>
            <p className="mt-5 font-display text-xl">{it.title}</p>
            <p className="mt-1 text-sm text-muted">{it.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────── Recently viewed ───────── */
export function RecentlyViewed({ exclude }: { exclude?: string }) {
  const recent = useStore((s) => s.recent);
  const list = recent.filter((s) => s !== exclude).map((s) => getProduct(s)!).filter(Boolean).slice(0, 4);
  if (!list.length) return null;
  return (
    <section className="mx-auto max-w-7xl border-t border-line px-4 py-20 sm:px-6">
      <p className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.24em] text-brand uppercase"><span className="h-px w-8 bg-brand" /> Pick up where you left off</p>
      <h2 className="mt-3 font-display text-4xl">Recently viewed</h2>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
