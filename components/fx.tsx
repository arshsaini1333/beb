"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Logo } from "./Logo";

/* Run a callback once when an element scrolls into view. */
function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

/* ───────── Split-word text reveal ───────── */
export function SplitText({ text, className = "", delay = 0, as: Tag = "span" }: { text: string; className?: string; delay?: number; as?: "span" | "h1" | "h2" | "p" }) {
  const [ref, inView] = useInView<HTMLElement>(0.3);
  const words = text.split(" ");
  return (
    <Tag ref={ref as never} className={`${className} ${inView ? "is-in" : ""}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="split-word" aria-hidden>
          <span style={{ transitionDelay: `${delay + i * 70}ms` }}>{w}&nbsp;</span>
        </span>
      ))}
    </Tag>
  );
}

/* ───────── Animated counter ───────── */
export function Counter({ to, suffix = "", duration = 1400 }: { to: number; suffix?: string; duration?: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.5);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / duration);
      setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

/* ───────── Magnetic wrapper ───────── */
export function Magnetic({ children, strength = 0.35, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [t, setT] = useState({ x: 0, y: 0 });
  return (
    <span
      ref={ref}
      className={`inline-block transition-transform duration-300 ease-out ${className}`}
      style={{ transform: `translate(${t.x}px, ${t.y}px)` }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        setT({ x: (e.clientX - r.left - r.width / 2) * strength, y: (e.clientY - r.top - r.height / 2) * strength });
      }}
      onPointerLeave={() => setT({ x: 0, y: 0 })}
    >
      {children}
    </span>
  );
}

/* ───────── Scroll-linked word highlight ───────── */
export function ScrollHighlight({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setP(Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const on = i / words.length < p;
        const accent = w.startsWith("*");
        return (
          <span key={i} className={`transition-colors duration-300 ${on ? (accent ? "text-brand italic" : "text-ink") : "text-ink/15"}`}>
            {accent ? w.slice(1) : w}{" "}
          </span>
        );
      })}
    </p>
  );
}

/* ───────── Parallax image wrapper ───────── */
export function Parallax({ children, speed = 0.12, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setY((r.top + r.height / 2 - window.innerHeight / 2) * -speed);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);
  return (
    <div ref={ref} className={className}>
      <div style={{ transform: `translate3d(0, ${y}px, 0)` }} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

/* ───────── Custom cursor ───────── */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [hot, setHot] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      setVisible(true);
      const t = e.target as HTMLElement;
      const c = t.closest<HTMLElement>("[data-cursor]");
      setLabel(c?.dataset.cursor ?? null);
      setHot(!!t.closest("a, button, [role=tab], select, label"));
    };
    const leave = () => setVisible(false);
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const size = label ? 84 : hot ? 46 : 30;
  return (
    <>
      <div ref={ring} className="cursor-ring grid place-items-center" style={{ opacity: visible ? 1 : 0 }} aria-hidden>
        <div
          className={`grid place-items-center rounded-full transition-all duration-300 ease-out ${
            label ? "bg-brand text-white" : hot ? "border border-brand bg-brand/10" : "border border-ink/40"
          }`}
          style={{ width: size, height: size }}
        >
          {label && <span className="text-[11px] font-semibold tracking-[0.14em] uppercase">{label}</span>}
        </div>
      </div>
      <div
        ref={dot}
        className="cursor-dot h-1.5 w-1.5 bg-brand transition-opacity"
        style={{ opacity: visible && !label ? 1 : 0 }}
        aria-hidden
      />
    </>
  );
}

/* ───────── Intro curtain (first visit per session) ───────── */
export function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try {
      if (sessionStorage.getItem("beb-intro") || location.search.includes("nointro")) {
        if (ref.current) ref.current.style.display = "none";
      } else sessionStorage.setItem("beb-intro", "1");
    } catch {
      /* ignore */
    }
  }, []);
  return (
    <div ref={ref} className="intro pointer-events-none fixed inset-0 z-[120] grid place-items-center bg-white" aria-hidden>
      <div className="intro-logo text-[96px] sm:text-[140px]">
        <Logo tagline />
      </div>
    </div>
  );
}
