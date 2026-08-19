import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About",
  description:
    "Colin Rathbun founded The Travelling Tea Party to bring a cupboard of serious tea down the road, to homes, tents, offices, and hotels.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="The host"
        title="Colin Rathbun"
        lede="Years with tea, with service, and with the particular pleasure of a table that feels like an occasion. He founded The Travelling Tea Party so the good pot could take the road."
      />
      <section className="mx-auto max-w-3xl px-5 py-14 md:px-8">
        <div className="space-y-6 text-lg leading-relaxed text-muted">
          <p>
            The name is literal. The party travels. The cupboard is packed. The
            brass is wrapped. The tea is chosen for the night you actually have,
            not a catalog photograph.
          </p>
          <p>
            Colin is a host who takes tea as seriously as a good kitchen takes
            stock. Short sentences at the table. Long steeps when the leaf asks
            for them. Warm, a little theatrical, never cute.
          </p>
          <p>
            The shop exists so a guest can take the evening home. The hospitality
            work exists so a hotel does not have to hire a tea person to look like
            it cares. One brand. Three doors. The same standard.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <Link href="/parties" className="lantern-card p-5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold">
              Door I
            </p>
            <p className="mt-2 font-display text-2xl text-cream">Parties</p>
          </Link>
          <Link href="/shop" className="lantern-card p-5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold">
              Door II
            </p>
            <p className="mt-2 font-display text-2xl text-cream">Shop</p>
          </Link>
          <Link href="/hospitality" className="lantern-card p-5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold">
              Door III
            </p>
            <p className="mt-2 font-display text-2xl text-cream">Hospitality</p>
          </Link>
        </div>
      </section>
    </>
  );
}
