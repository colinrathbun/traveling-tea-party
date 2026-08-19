import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ShopFilter } from "@/components/ShopFilter";
import { teas } from "@/lib/teas";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Loose tea in 50g tins for the cupboard and 250g pouches for hosts and hospitality. Black, green, oolong, and herbal.",
};

export default function ShopPage() {
  return (
    <>
      <PageHero
        kicker="Door two"
        title="The shop"
        lede="Small tins for the cupboard. Large pouches for hosts and hotels. The same teas Colin pours when the lanterns are lit."
      />
      <section className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <ShopFilter teas={teas} />
      </section>
    </>
  );
}
