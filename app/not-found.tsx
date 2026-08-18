import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center md:px-8">
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">
        Missing page
      </p>
      <h1 className="mt-3 font-display text-5xl text-forest">This cup is empty.</h1>
      <p className="mt-4 text-muted">The page is not here. The tea still is.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          Home
        </Link>
        <Link href="/shop" className="btn-ghost">
          The shop
        </Link>
      </div>
    </div>
  );
}
