import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { TeaCard } from "@/components/TeaCard";
import { getTea, teas, typeWash } from "@/lib/teas";

export function generateStaticParams() {
  return teas.map((tea) => ({ slug: tea.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tea = getTea(slug);
  if (!tea) return { title: "Tea" };
  return {
    title: tea.name,
    description: tea.story,
  };
}

export default async function TeaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tea = getTea(slug);
  if (!tea) notFound();

  const related = teas.filter((item) => item.type === tea.type && item.slug !== tea.slug).slice(0, 3);

  return (
    <article>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-2 md:px-8 md:py-16">
        <div>
          <div className={`relative flex min-h-72 items-end rounded-2xl px-6 py-6 ${typeWash(tea.type)}`}>
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] opacity-80">
                {tea.type}
              </p>
              <h1 className="mt-2 font-display text-5xl leading-none">{tea.name}</h1>
            </div>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-muted">{tea.story}</p>
          <p className="mt-4 text-sm text-forest">
            <span className="font-semibold">Origin. </span>
            {tea.origin}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {tea.tastingNotes.map((note) => (
              <span
                key={note}
                className="rounded-full border border-forest/15 bg-linen px-3 py-1 text-sm text-forest"
              >
                {note}
              </span>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            <span className="font-semibold text-forest">How to steep. </span>
            {tea.steep}
          </p>
        </div>
        <div>
          <AddToCart tea={tea} />
          <p className="mt-4 text-sm">
            <Link href="/shop" className="text-gold underline-offset-4 hover:underline">
              Back to the shop
            </Link>
          </p>
        </div>
      </div>

      {related.length ? (
        <section className="border-t border-forest/10 bg-parchment/30">
          <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
            <h2 className="font-display text-3xl text-forest">Also in {tea.type}</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <TeaCard key={item.slug} tea={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}
