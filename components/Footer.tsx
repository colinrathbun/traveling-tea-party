import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

const doors = [
  { href: "/parties", label: "Parties & Tastings", blurb: "The table comes down the road." },
  { href: "/shop", label: "The Shop", blurb: "Loose tea for cupboard and host." },
  { href: "/hospitality", label: "Hospitality", blurb: "Hotels and kitchens, done seriously." },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-gold/20 bg-ink-deep text-cream">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo
              variant="gold"
              className="h-12 w-auto max-w-[260px] object-contain object-left"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
              Colin Rathbun brings the cupboard to you. Homes, tents, offices,
              hotels. The road is the cellar.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3 md:col-span-7">
            {doors.map((door) => (
              <Link
                key={door.href}
                href={door.href}
                className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold">
                  Door
                </p>
                <p className="mt-2 font-display text-xl group-hover:text-gold-soft">
                  {door.label}
                </p>
                <p className="mt-1 text-sm text-cream/65">{door.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-gold/15 pt-6 text-xs uppercase tracking-[0.16em] text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} The Travelling Tea Party</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/about" className="hover:text-cream">
              About Colin
            </Link>
            <Link href="/contact" className="hover:text-cream">
              Write
            </Link>
            <Link href="/order" className="hover:text-cream">
              Basket
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
