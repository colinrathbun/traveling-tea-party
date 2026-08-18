import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About",
  description:
    "Colin Rathbun founded The Traveling Tea Party to bring a proper table to homes, gardens, offices, and hotels.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="The host"
        title="Colin Rathbun"
        lede="Years with tea, with service, and with the particular pleasure of a table that feels like an occasion. He founded The Traveling Tea Party so the good pot could leave the shop."
      />
      <section className="mx-auto max-w-3xl px-5 py-14 md:px-8">
        <div className="space-y-6 text-lg leading-relaxed text-muted">
          <p>
            The name is literal. The party travels. The linen is packed. The brass
            is wrapped. The tea is chosen for the room you actually have, not a
            catalog photograph.
          </p>
          <p>
            Colin is not a sommelier in costume. He is a host who takes tea as
            seriously as a good kitchen takes stock. Short sentences at the table.
            Long steeps when the leaf asks for them. Warm, a little theatrical,
            never cute.
          </p>
          <p>
            The shop exists so a guest can take the afternoon home. The hospitality
            work exists so a hotel does not have to hire a tea person to look like
            it cares. One brand. Three doors. The same standard.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <Link href="/parties" className="rounded-2xl border border-forest/10 bg-linen p-5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold">
              Door I
            </p>
            <p className="mt-2 font-display text-2xl text-forest">Parties</p>
          </Link>
          <Link href="/shop" className="rounded-2xl border border-forest/10 bg-linen p-5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold">
              Door II
            </p>
            <p className="mt-2 font-display text-2xl text-forest">Shop</p>
          </Link>
          <Link href="/hospitality" className="rounded-2xl border border-forest/10 bg-linen p-5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold">
              Door III
            </p>
            <p className="mt-2 font-display text-2xl text-forest">Hospitality</p>
          </Link>
        </div>
      </section>
    </>
  );
}
