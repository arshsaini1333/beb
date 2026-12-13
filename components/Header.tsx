"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { ArrowIcon, BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from "./Icons";
import { actions, useStore } from "@/lib/store";
import { CATEGORIES, FREE_SHIPPING_AT, PRODUCTS, getProduct } from "@/lib/products";
import { inr } from "@/lib/format";

const LEFT_NAV = [
  { href: "/shop", label: "Shop", mega: true },
  { href: "/shop?c=skincare", label: "Skincare" },
  { href: "/shop?c=makeup", label: "Makeup" },
];
const RIGHT_NAV = [
  { href: "/shop?c=hair", label: "Hair Care" },
  { href: "/#ritual", label: "Ritual" },
  { href: "/#quiz", label: "Quiz" },
];
const ALL_NAV = [...LEFT_NAV, ...RIGHT_NAV];

const ANNOUNCE = [
  `Complimentary shipping on orders above ${inr(FREE_SHIPPING_AT)}`,
  "Use code BOLD10 for 10% off your first order",
  "India's first keratin straightening shampoo & conditioner",
];

const MEGA_IMG: Record<string, string> = {
  skincare: "vitamin-c-face-wash",
  makeup: "waterproof-foundation",
  hair: "keratin-shampoo",
  body: "body-lotion",
};

function NavLink({ href, label, onEnter }: { href: string; label: string; onEnter?: () => void }) {
  return (
    <Link href={href} onPointerEnter={onEnter} className="group relative py-2 text-[13px] font-medium tracking-[0.08em] text-ink/75 uppercase transition hover:text-ink">
      {label}
      <span className="absolute -bottom-0.5 left-1/2 h-[5px] w-[5px] -translate-x-1/2 scale-0 rounded-full bg-brand transition-transform duration-300 group-hover:scale-100" />
    </Link>
  );
}

export function Header() {
  const cart = useStore((s) => s.cart);
  const wishlist = useStore((s) => s.wishlist);
  const count = cart.reduce((a, l) => a + l.qty, 0);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menu, setMenu] = useState(false);
  const [mega, setMega] = useState(false);
  const [megaCat, setMegaCat] = useState<string>("skincare");
  const [ann, setAnn] = useState(0);
  const [bump, setBump] = useState(false);
  const prev = useRef(count);
  const pathname = usePathname();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? y / h : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setAnn((a) => (a + 1) % ANNOUNCE.length), 3800);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (count > prev.current) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 450);
      prev.current = count;
      return () => clearTimeout(t);
    }
    prev.current = count;
  }, [count]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement))) {
        e.preventDefault();
        actions.openSearch(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenu(false);
    setMega(false);
  }

  const megaProducts = PRODUCTS.filter((p) => p.category === megaCat).slice(0, 3);
  const megaHero = getProduct(MEGA_IMG[megaCat])!;

  return (
    <>
      <div className="relative z-50 h-9 overflow-hidden bg-ink text-center text-[11px] font-medium tracking-[0.14em] text-white uppercase">
        {ANNOUNCE.map((a, i) => (
          <p
            key={a}
            className="absolute inset-0 flex items-center justify-center px-4 transition-all duration-700"
            style={{ transform: `translateY(${(i - ann) * 100}%)`, opacity: i === ann ? 1 : 0 }}
          >
            {a}
          </p>
        ))}
      </div>

      <header
        onPointerLeave={() => setMega(false)}
        className={`sticky top-0 z-40 transition-all duration-500 ${hidden && !mega ? "-translate-y-full" : "translate-y-0"} ${
          scrolled || mega ? "bg-white/85 shadow-[0_10px_40px_-20px_rgba(12,11,13,0.25)] backdrop-blur-2xl" : "bg-white"
        }`}
      >
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:h-20 sm:px-6">
          <div className="flex items-center gap-7">
            <button className="-ml-2 rounded-full p-2 hover:bg-black/5 lg:hidden" onClick={() => setMenu(true)} aria-label="Open menu">
              <MenuIcon />
            </button>
            <nav className="hidden items-center gap-7 lg:flex">
              {LEFT_NAV.map((n) => (
                <NavLink key={n.label} href={n.href} label={n.label} onEnter={() => setMega(!!n.mega)} />
              ))}
            </nav>
          </div>

          <Link href="/" className="text-[34px] sm:text-[42px]" aria-label="BEB home" onPointerEnter={() => setMega(false)}>
            <Logo tagline />
          </Link>

          <div className="flex items-center justify-end gap-7">
            <nav className="hidden items-center gap-7 xl:flex" onPointerEnter={() => setMega(false)}>
              {RIGHT_NAV.map((n) => (
                <NavLink key={n.label} href={n.href} label={n.label} />
              ))}
            </nav>
            <div className="flex items-center gap-0.5 sm:gap-1">
              <button onClick={() => actions.openSearch(true)} className="rounded-full p-2.5 transition hover:bg-blush hover:text-brand" aria-label="Search (Ctrl K)">
                <SearchIcon width={21} height={21} />
              </button>
              <Link href="/wishlist" className="relative rounded-full p-2.5 transition hover:bg-blush hover:text-brand" aria-label={`Wishlist, ${wishlist.length} items`}>
                <HeartIcon width={21} height={21} />
                {wishlist.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-ink px-1 text-[9px] font-bold text-white">{wishlist.length}</span>
                )}
              </Link>
              <button onClick={() => actions.openCart(true)} className="relative rounded-full p-2.5 transition hover:bg-blush hover:text-brand" aria-label={`Bag, ${count} items`}>
                <BagIcon width={21} height={21} />
                {count > 0 && (
                  <span className={`absolute top-0.5 right-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-brand px-1 text-[9px] font-bold text-white ${bump ? "pop" : ""}`}>
                    {count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mega menu */}
        <div
          className={`absolute inset-x-0 top-full hidden overflow-hidden border-t border-line bg-white shadow-[0_40px_60px_-30px_rgba(12,11,13,0.25)] transition-all duration-500 lg:block ${
            mega ? "visible max-h-[440px] opacity-100" : "invisible max-h-0 opacity-0"
          }`}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-[220px_1fr_300px] gap-10 px-6 py-10">
            <ul className="space-y-1">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/shop?c=${c.id}`}
                    onPointerEnter={() => setMegaCat(c.id)}
                    className={`group flex items-center justify-between rounded-xl px-4 py-3 font-display text-2xl transition ${
                      megaCat === c.id ? "bg-blush text-brand" : "text-ink hover:text-brand"
                    }`}
                  >
                    {c.label}
                    <ArrowIcon width={16} height={16} className={`transition ${megaCat === c.id ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`} />
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Link href="/shop" className="px-4 text-xs font-semibold tracking-[0.16em] text-muted uppercase hover:text-brand">View all 25 →</Link>
              </li>
            </ul>
            <div key={megaCat} className="grid grid-cols-3 gap-5">
              {megaProducts.map((p, i) => (
                <Link key={p.slug} href={`/products/${p.slug}`} className="group fade-up" style={{ animationDelay: `${i * 70}ms` }}>
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
                    <Image src={p.image} alt={p.name} fill sizes="200px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </span>
                  <span className="mt-3 block text-sm leading-snug font-medium group-hover:text-brand">{p.name}</span>
                  <span className="text-sm text-muted">{inr(p.price)}</span>
                </Link>
              ))}
            </div>
            <Link href={`/products/${megaHero.slug}`} className="group relative overflow-hidden rounded-3xl bg-ink">
              <Image key={megaHero.slug} src={megaHero.image} alt={megaHero.name} fill sizes="300px" className="mask-up object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="text-[10px] font-semibold tracking-[0.2em] text-brand-2 uppercase">Hero pick</span>
                <span className="mt-1 block font-display text-2xl leading-tight">{megaHero.name}</span>
                <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase">Discover <ArrowIcon width={14} height={14} /></span>
              </span>
            </Link>
          </div>
        </div>

        <div className="h-px bg-line">
          <div className="h-[2px] origin-left bg-gradient-to-r from-brand to-brand-2" style={{ transform: `scaleX(${progress})` }} />
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${menu ? "" : "pointer-events-none"}`} aria-hidden={!menu}>
        <div className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity ${menu ? "opacity-100" : "opacity-0"}`} onClick={() => setMenu(false)} />
        <aside className={`absolute top-0 left-0 flex h-full w-[86%] max-w-sm flex-col bg-white p-6 transition-transform duration-500 ${menu ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex items-center justify-between">
            <span className="text-[38px]"><Logo tagline /></span>
            <button onClick={() => setMenu(false)} aria-label="Close menu" className="rounded-full p-2 hover:bg-black/5"><CloseIcon /></button>
          </div>
          <nav className="mt-10 flex flex-col">
            {[...ALL_NAV, { href: "/wishlist", label: "Wishlist" }].map((n, i) => (
              <Link
                key={n.label}
                href={n.href}
                onClick={() => setMenu(false)}
                className="flex items-center justify-between border-b border-line py-4 font-display text-3xl transition-all duration-500 hover:text-brand"
                style={{ transitionDelay: menu ? `${i * 50}ms` : "0ms", opacity: menu ? 1 : 0, transform: menu ? "none" : "translateX(-20px)" }}
              >
                {n.label}
                <ArrowIcon width={18} height={18} className="text-muted" />
              </Link>
            ))}
          </nav>
          <p className="mt-auto text-xs tracking-[0.2em] text-muted uppercase">Bold · Elegant · Beauty</p>
        </aside>
      </div>
    </>
  );
}
