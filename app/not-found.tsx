import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-32 text-center">
      <p className="font-display text-8xl text-brand">404</p>
      <h1 className="mt-4 font-display text-4xl">This look doesn&apos;t exist</h1>
      <p className="mt-2 text-muted">The page you&apos;re after has moved or never existed.</p>
      <Link href="/shop" className="mt-8 inline-block rounded-full bg-ink px-8 py-4 text-sm font-semibold text-white hover:bg-brand">
        Back to the shop
      </Link>
    </section>
  );
}
