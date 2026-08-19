import Link from "next/link";
import { TeaCard } from "@/components/TeaCard";
import { teas } from "@/lib/teas";

const doors = [
  {
    href: "/parties",
    roman: "I",
    title: "Parties & Tastings",
    body: "The table comes down the road. Homes, tents, offices. You keep the guests. He keeps the pot.",
    cta: "See the packages",
  },
  {
    href: "/shop",
    roman: "II",
    title: "Shop",
    body: "Loose leaf in tins for the cupboard and pouches for hosts. Black, green, oolong, herbal. Chosen to pour well after dark.",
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
      <section className="relative min-h-[78vh] overflow-hidden md:min-h-[88vh]">
        <img
          src="/brand/hero-desert-road.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[center_60%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/20" />
        <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-24 md:min-h-[88vh] md:px-8 md:pb-24">
          <p className="kicker">The Travelling Tea Party</p>
          <h1 className="mt-5 max-w-4xl font-display text-[3.1rem] leading-[0.92] text-cream md:text-[6rem]">
            The road is the cellar.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream/85 md:text-xl">
            We arrive with the leaves. You keep the evening.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/parties" className="btn-primary">
              Book a party
            </Link>
            <Link href="/shop" className="btn-ghost">
              Open the shop
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img
          src="/brand/band-night-tent.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/55 to-ink/25" />
        <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
          <div>
            <p className="kicker">After dark</p>
            <h2 className="mt-3 font-display text-4xl text-cream md:text-5xl">
              Under canvas. After dark.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-cream/80">
              A traveling cupboard of strange and gentle teas.
            </p>
          </div>
          <ul className="grid gap-4 text-cream/80">
            <li className="border-b border-gold/20 pb-4">
              Lanterns, brass, and glass bottles of infusion.
            </li>
            <li className="border-b border-gold/20 pb-4">
              Leaves packed for the road, poured for the night you actually have.
            </li>
            <li className="border-b border-gold/20 pb-4">
              Water at the right heat. Milk, lemon, honey. The quiet work of pacing a table.
            </li>
            <li>
              Setup before guests sit. A clean strike when they have gone.
            </li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div>
          <p className="kicker">Choose a door</p>
          <h2 className="mt-2 font-display text-4xl text-cream md:text-5xl">
            Three ways in
          </h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {doors.map((door) => (
            <Link
              key={door.href}
              href={door.href}
              className="door-card group flex flex-col p-6 transition-colors hover:bg-plum focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <p className="font-display text-3xl text-gold">{door.roman}</p>
              <h3 className="mt-4 font-display text-3xl leading-tight text-cream group-hover:text-gold-soft">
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

      <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="kicker">From the shop</p>
            <h2 className="mt-2 font-display text-4xl text-cream">A first pour</h2>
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

      <section className="border-t border-gold/20 bg-ink-deep">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center md:px-8 md:py-20">
          <p className="font-display text-3xl italic leading-snug text-cream md:text-4xl">
            “The road is the cellar. The tent is the room. The tea is the reason to stay.”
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

