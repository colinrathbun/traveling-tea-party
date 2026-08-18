import Link from "next/link";
import { formatPrice, typeWash, type Tea } from "@/lib/teas";

export function TeaCard({ tea }: { tea: Tea }) {
  const from = tea.sizes[0].price;
  return (
    <Link
      href={`/shop/${tea.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-forest/10 bg-linen transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <div className={`relative flex h-44 items-end px-5 py-4 ${typeWash(tea.type)}`}>
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] opacity-80">
          {tea.type}
        </p>
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, currentColor 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
          aria-hidden
        />
      </div>
      <div className="flex flex-1 flex-col px-5 py-5">
        <h3 className="font-display text-2xl leading-tight text-forest group-hover:text-moss">
          {tea.name}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
          {tea.story}
        </p>
        <p className="mt-auto pt-5 text-sm text-forest">
          From {formatPrice(from)}
          <span className="text-muted"> / {tea.sizes[0].label}</span>
        </p>
      </div>
    </Link>
  );
}
