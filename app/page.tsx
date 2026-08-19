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
      <section className="dusk-sky relative overflow-hidden">
        <DuskLandscape />
        <div className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-16 md:px-8 md:pb-32 md:pt-24">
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

      <section className="tent-band relative overflow-hidden">
        <TentOrnaments />
        <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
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

function DuskLandscape() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
    >
      <g fill="#f3e6d0" opacity="0.7">
        <circle cx="120" cy="70" r="1.1" />
        <circle cx="210" cy="40" r="0.8" />
        <circle cx="340" cy="90" r="1" />
        <circle cx="480" cy="36" r="0.7" />
        <circle cx="620" cy="64" r="1.1" />
        <circle cx="760" cy="28" r="0.8" />
        <circle cx="890" cy="80" r="1" />
        <circle cx="1020" cy="44" r="0.7" />
        <circle cx="1160" cy="72" r="1.1" />
        <circle cx="1280" cy="32" r="0.8" />
        <circle cx="180" cy="120" r="0.6" />
        <circle cx="980" cy="110" r="0.6" />
        <circle cx="540" cy="110" r="0.5" />
      </g>
      <ellipse cx="720" cy="560" rx="520" ry="70" fill="#e09a5a" opacity="0.28" />
      <path d="M0 470 C 180 430 280 500 430 455 C 590 408 700 500 860 450 C 1040 392 1180 470 1440 420 L 1440 720 L 0 720 Z" fill="#3a2218" />
      <path d="M0 520 C 220 480 360 560 540 515 C 720 468 860 560 1040 510 C 1200 470 1320 530 1440 500 L 1440 720 L 0 720 Z" fill="#241510" />
      <path d="M0 580 C 260 550 480 610 720 575 C 980 538 1180 600 1440 570 L 1440 720 L 0 720 Z" fill="#160e0c" />
      <g transform="translate(1040 508) scale(0.9)" fill="#0b0709" opacity="0.88">
        <circle cx="16" cy="36" r="7" />
        <circle cx="46" cy="36" r="7" />
        <path d="M6 34 h56 v-10 h-8 l-7-11 h-24 l-8 11 h-9 z" />
        <rect x="18" y="16" width="10" height="8" opacity="0.7" />
      </g>
      <ellipse cx="1072" cy="548" rx="34" ry="5" fill="#d4926a" opacity="0.18" />
    </svg>
  );
}

function TentOrnaments() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <g fill="#f3e6d0" opacity="0.35">
        <circle cx="160" cy="36" r="1" />
        <circle cx="300" cy="22" r="0.7" />
        <circle cx="700" cy="28" r="0.8" />
        <circle cx="1100" cy="20" r="1" />
        <circle cx="1280" cy="40" r="0.7" />
      </g>
      <g transform="translate(160 150)" fill="none" stroke="#c5a059" strokeWidth="1.4">
        <path d="M18 8 h10 v8 H18 Z" />
        <path d="M14 16 h18 v28 H14 Z" />
        <path d="M18 28 h10" />
        <circle cx="23" cy="36" r="2.4" fill="#e6b86a" stroke="none" />
      </g>
      <g transform="translate(1180 170)" fill="none" stroke="#c5a059" strokeWidth="1.3">
        <path d="M10 8 q8 -10 16 0 v34 q-8 8 -16 0 z" />
        <path d="M18 8 v34" />
        <path d="M10 44 h16" />
      </g>
      <g transform="translate(1236 188)" fill="none" stroke="#c5a059" strokeWidth="1.3" opacity="0.8">
        <path d="M8 10 q6 -8 12 0 v26 q-6 6 -12 0 z" />
        <path d="M14 10 v26" />
      </g>
    </svg>
  );
}
