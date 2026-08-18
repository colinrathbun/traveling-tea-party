import Link from "next/link";
import { TeaCard } from "@/components/TeaCard";
import { teas } from "@/lib/teas";

const doors = [
  {
    href: "/parties",
    roman: "I",
    title: "Parties & Tastings",
    body: "Colin arrives with the table. Homes, gardens, offices, the odd beautiful shed. You keep the guests. He keeps the pot.",
    cta: "See the packages",
  },
  {
    href: "/shop",
    roman: "II",
    title: "The Shop",
    body: "Loose tea in tins for the cupboard and pouches for hosts. Black, green, oolong, herbal. Chosen to pour well in a real room.",
    cta: "Browse the teas",
  },
  {
    href: "/hospitality",
    roman: "III",
    title: "Hospitality",
    body: "Guest-room trays, a restaurant tea list, staff who know the water. For hotels and kitchens that want tea to stand next to wine.",
    cta: "Programs for F&B",
  },
];

const featured = ["imperial-earl-grey", "ali-shan-mist", "rose-evening"]
  .map((slug) => teas.find((tea) => tea.slug === slug))
  .filter(Boolean);

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden>
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-rose-dust/50 blur-3xl" />
          <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-gold-soft/30 blur-3xl" />
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-gold">
            One brand, three doors
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-[3.2rem] leading-[0.92] text-forest md:text-[6.2rem]">
            A proper tea party.
            <span className="italic text-moss"> At your table.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            Colin Rathbun comes to the house, the garden, the office, the hotel.
            Cream linen. Brass. Garden roses. Tea worth lingering over. A little
            theater. No costume.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/parties" className="btn-primary">
              Book a party
            </Link>
            <Link href="/shop" className="btn-ghost">
              Open the shop
            </Link>
          </div>
        </div>
      </section>

      <div className="rule mx-auto max-w-6xl" />

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">
              Choose a door
            </p>
            <h2 className="mt-2 font-display text-4xl text-forest md:text-5xl">
              Three ways in
            </h2>
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {doors.map((door) => (
            <Link
              key={door.href}
              href={door.href}
              className="group flex flex-col rounded-2xl border border-forest/10 bg-linen p-6 transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <p className="font-display text-3xl text-gold-soft">{door.roman}</p>
              <h3 className="mt-4 font-display text-3xl leading-tight text-forest group-hover:text-moss">
                {door.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {door.body}
              </p>
              <p className="mt-6 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold">
                {door.cta}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-forest text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-20">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold-soft">
              What arrives
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              The cupboard comes with him.
            </h2>
          </div>
          <ul className="grid gap-4 text-cream/85">
            <li className="border-b border-cream/15 pb-4">
              Linen, brass, porcelain, and flowers when the season allows.
            </li>
            <li className="border-b border-cream/15 pb-4">
              Water at the right heat. Milk, lemon, honey. The quiet work of pacing a table.
            </li>
            <li className="border-b border-cream/15 pb-4">
              Teas from the shop, chosen for the room you actually have.
            </li>
            <li>
              Setup before guests sit. A clean strike when they have gone.
            </li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">
              From the shop
            </p>
            <h2 className="mt-2 font-display text-4xl text-forest">A first pour</h2>
          </div>
          <Link href="/shop" className="btn-ghost">
            All teas
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {featured.map((tea) =>
            tea ? <TeaCard key={tea.slug} tea={tea} /> : null,
          )}
        </div>
      </section>

      <section className="border-t border-forest/10 bg-parchment/40">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center md:px-8 md:py-20">
          <p className="font-display text-3xl italic leading-snug text-forest md:text-4xl">
            “Not a matcha startup. Not your grandmother’s chintz. A table that
            knows what it is doing.”
          </p>
          <p className="mt-6 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
            Colin Rathbun
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/contact" className="btn-primary">
              Write to book
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
