"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { actions, cartTotals, useStore } from "@/lib/store";
import { FREE_SHIPPING_AT, getProduct } from "@/lib/products";
import { inr } from "@/lib/format";
import { ArrowIcon, BagIcon } from "./Icons";

const SHIPPING_FEE = 79;

type Form = { name: string; phone: string; email: string; address: string; city: string; pincode: string; state: string };
const EMPTY: Form = { name: "", phone: "", email: "", address: "", city: "", pincode: "", state: "" };

function Field({ label, error, ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold tracking-wide text-muted uppercase">{label}</span>
      <input
        {...rest}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10 ${
          error ? "border-brand" : "border-black/15"
        }`}
      />
      {error && <span className="mt-1 block text-xs text-brand">{error}</span>}
    </label>
  );
}

export function CheckoutView() {
  const cart = useStore((s) => s.cart);
  const coupon = useStore((s) => s.coupon);
  const t = useMemo(() => cartTotals(cart, coupon), [cart, coupon]);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Form>>({});
  const [delivery, setDelivery] = useState<"standard" | "express">("standard");
  const [order, setOrder] = useState<{ id: string; total: number; items: number; name: string } | null>(null);

  const after = t.subtotal - t.discount;
  const shipping = delivery === "express" ? 149 : after >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE;
  const total = after + shipping;

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e: Partial<Form> = {};
    if (form.name.trim().length < 2) e.name = "Please enter your full name";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, "").slice(-10))) e.phone = "Enter a valid 10-digit mobile number";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (form.address.trim().length < 6) e.address = "Please enter your full address";
    if (!form.city.trim()) e.city = "Required";
    if (!/^\d{6}$/.test(form.pincode)) e.pincode = "6-digit PIN code";
    if (!form.state.trim()) e.state = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  if (order) {
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center">
        <svg viewBox="0 0 52 52" className="mx-auto h-24 w-24">
          <circle cx="26" cy="26" r="24" fill="#b3125f" className="fade-up" />
          <path d="M15 27l7 7 15-15" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="draw-check" />
        </svg>
        <h1 className="fade-up mt-8 font-display text-5xl">Thank you, {order.name.split(" ")[0]}!</h1>
        <p className="fade-up mt-4 text-muted">
          Your order <b className="text-ink">#{order.id}</b> for {order.items} item{order.items === 1 ? "" : "s"} ({inr(order.total)}) has been placed.
        </p>
        <p className="mt-2 text-xs text-muted">This is a demo storefront — no payment was taken and no order was sent.</p>
        <Link href="/shop" className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-sm font-semibold text-white hover:bg-brand">
          Continue shopping <ArrowIcon width={18} height={18} />
        </Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="mx-auto max-w-xl px-4 py-28 text-center">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-soft text-brand"><BagIcon width={36} height={36} /></div>
        <h1 className="mt-6 font-display text-4xl">Your bag is empty</h1>
        <p className="mt-2 text-muted">Add a few favourites before checking out.</p>
        <Link href="/shop" className="mt-8 inline-block rounded-full bg-ink px-8 py-4 text-sm font-semibold text-white hover:bg-brand">Shop now</Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl sm:text-5xl">Checkout</h1>

      <ol className="mt-6 flex items-center gap-3 text-sm font-semibold">
        {["Address", "Delivery & payment"].map((s, i) => (
          <li key={s} className="flex items-center gap-3">
            <span className={`grid h-8 w-8 place-items-center rounded-full transition ${step > i ? "bg-brand text-white" : "bg-black/10 text-muted"}`}>{i + 1}</span>
            <span className={step > i ? "text-ink" : "text-muted"}>{s}</span>
            {i === 0 && <span className="h-px w-10 bg-black/15" />}
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          {step === 1 && (
            <form
              key="s1"
              noValidate
              className="fade-up grid gap-4 rounded-3xl bg-sand p-6 sm:grid-cols-2 sm:p-8"
              onSubmit={(e) => {
                e.preventDefault();
                if (validate()) setStep(2);
              }}
            >
              <div className="sm:col-span-2"><Field label="Full name" value={form.name} onChange={set("name")} error={errors.name} autoComplete="name" /></div>
              <Field label="Mobile number" value={form.phone} onChange={set("phone")} error={errors.phone} inputMode="tel" autoComplete="tel" />
              <Field label="Email" type="email" value={form.email} onChange={set("email")} error={errors.email} autoComplete="email" />
              <div className="sm:col-span-2"><Field label="Address" value={form.address} onChange={set("address")} error={errors.address} autoComplete="street-address" /></div>
              <Field label="City" value={form.city} onChange={set("city")} error={errors.city} autoComplete="address-level2" />
              <Field label="PIN code" value={form.pincode} onChange={set("pincode")} error={errors.pincode} inputMode="numeric" maxLength={6} autoComplete="postal-code" />
              <div className="sm:col-span-2"><Field label="State" value={form.state} onChange={set("state")} error={errors.state} autoComplete="address-level1" /></div>
              <button className="group mt-2 flex items-center justify-center gap-2 rounded-full bg-ink py-4 text-sm font-semibold text-white hover:bg-brand sm:col-span-2">
                Continue to delivery <ArrowIcon width={18} height={18} className="transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}

          {step === 2 && (
            <div key="s2" className="fade-up space-y-6">
              <div className="rounded-3xl bg-sand p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="text-sm">
                    <p className="text-xs font-semibold tracking-wide text-muted uppercase">Delivering to</p>
                    <p className="mt-1 font-semibold">{form.name} · {form.phone}</p>
                    <p className="text-muted">{form.address}, {form.city}, {form.state} {form.pincode}</p>
                  </div>
                  <button onClick={() => setStep(1)} className="text-sm font-semibold text-brand underline">Edit</button>
                </div>
              </div>
              <div className="rounded-3xl bg-sand p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-wide text-muted uppercase">Delivery speed</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {[
                    { id: "standard", label: "Standard", sub: "4–6 business days", price: after >= FREE_SHIPPING_AT ? "Free" : inr(SHIPPING_FEE) },
                    { id: "express", label: "Express", sub: "1–2 business days", price: inr(149) },
                  ].map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setDelivery(d.id as "standard" | "express")}
                      className={`rounded-2xl border-2 p-4 text-left transition ${delivery === d.id ? "border-brand bg-brand-soft" : "border-black/10 hover:border-black/30"}`}
                    >
                      <span className="flex justify-between font-semibold"><span>{d.label}</span><span>{d.price}</span></span>
                      <span className="text-sm text-muted">{d.sub}</span>
                    </button>
                  ))}
                </div>
                <p className="mt-6 text-xs font-semibold tracking-wide text-muted uppercase">Payment</p>
                <div className="mt-3 rounded-2xl border-2 border-brand bg-brand-soft p-4">
                  <p className="font-semibold">Pay on delivery</p>
                  <p className="text-sm text-muted">Cash or UPI when your order arrives. Online payments coming soon.</p>
                </div>
              </div>
              <button
                onClick={() => {
                  const id = `BEB${Math.floor(100000 + Math.random() * 900000)}`;
                  setOrder({ id, total, items: t.count, name: form.name });
                  actions.clearCart();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_#b3125f] hover:bg-brand-2"
              >
                Place order · {inr(total)}
              </button>
            </div>
          )}
        </div>

        <aside className="h-fit rounded-3xl border border-line bg-white p-6 shadow-luxe lg:sticky lg:top-28">
          <p className="font-display text-2xl">Order summary</p>
          <ul className="mt-5 max-h-72 space-y-3 overflow-y-auto pr-1">
            {cart.map((l) => {
              const p = getProduct(l.slug)!;
              return (
                <li key={l.slug} className="flex items-center gap-3">
                  <span className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg">
                    <Image src={p.image} alt="" fill sizes="48px" className="object-cover" />
                    <span className="absolute top-0.5 right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">{l.qty}</span>
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm">{p.name}</span>
                  <span className="text-sm font-semibold">{inr(p.price * l.qty)}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 space-y-2 border-t border-line pt-5 text-sm">
            <div className="flex justify-between text-muted"><span>Subtotal</span><span>{inr(t.subtotal)}</span></div>
            {t.discount > 0 && <div className="flex justify-between text-brand"><span>Coupon ({coupon})</span><span>−{inr(t.discount)}</span></div>}
            <div className="flex justify-between text-muted"><span>Shipping</span><span>{shipping === 0 ? "Free" : inr(shipping)}</span></div>
            <div className="flex justify-between border-t border-line pt-3 text-lg font-bold"><span>Total</span><span>{inr(total)}</span></div>
            <p className="text-xs text-green-700">You save {inr(t.savings)} vs MRP</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
