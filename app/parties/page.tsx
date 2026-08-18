import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHero } from "@/components/PageHero";
import { partyPackages } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Parties & Tastings",
  description:
    "Intimate parlor services, celebration tables, and guided tasting flights. Colin brings the tea party to your home, garden, or office.",
};

const brought = [
  { title: "The table", body: "Cream linen, brass, porcelain. Place settings that make a dining room feel kept." },
  { title: "The flowers", body: "Garden roses and whatever the week is growing. Nothing plastic. Nothing cute." },
  { title: "The tea", body: "Chosen with you. Two or five, depending on the package. Always loose leaf." },
  { title: "The service", body: "Pacing, water, milk, lemon, honey. Colin stays until the last cup is quiet." },
];

export default async function PartiesPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const params = await searchParams;
  const selected = partyPackages.some((item) => item.slug === params.package)
    ? params.package
    : "";

  return (
    <>
      <PageHero
        kicker="Door one"
        title="Parties & tastings"
        lede="He comes to you. You keep the house, the garden, the office terrace. He sets a table that behaves like an occasion."
      />

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {partyPackages.map((item) => (
            <article
              key={item.slug}
              id={item.slug}
              className="flex flex-col rounded-2xl border border-forest/10 bg-linen p-6"
            >
              <p className="font-display text-3xl text-gold-soft">{item.roman}</p>
              <h2 className="mt-3 font-display text-3xl text-forest">{item.name}</h2>
              <p className="mt-1 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold">
                {item.tag}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{item.summary}</p>
              <dl className="mt-5 grid gap-2 text-sm text-forest">
                <div className="flex justify-between gap-4 border-t border-forest/10 pt-2">
                  <dt className="text-muted">Guests</dt>
                  <dd>{item.guests}</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-forest/10 pt-2">
                  <dt className="text-muted">Time</dt>
                  <dd>{item.duration}</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-forest/10 pt-2">
                  <dt className="text-muted">Fee</dt>
                  <dd>{item.price}</dd>
                </div>
              </dl>
              <ul className="mt-5 space-y-2 text-sm text-muted">
                {item.includes.map((line) => (
                  <li key={line}>· {line}</li>
                ))}
              </ul>
              <a href={`#book`} className="btn-ghost mt-6">
                Inquire for {item.name}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-forest text-cream">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
          <h2 className="font-display text-4xl">What gets brought</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {brought.map((item) => (
              <div key={item.title}>
                <h3 className="font-display text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/75">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
        <div>
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">
            Booking
          </p>
          <h2 className="mt-2 font-display text-4xl text-forest">Ask for a date</h2>
          <p className="mt-4 max-w-md text-muted">
            Travel is priced with the inquiry. Weekends go first. If you already
            know the package, say so. If you do not, say how the room feels.
          </p>
        </div>
        <InquiryForm
          kind="party"
          extra={selected ? { package: selected } : undefined}
          submitLabel="Send the party inquiry"
          successTitle="The date is on the desk."
          successBody="Colin will write back with availability, travel, and a clear fee. Keep an eye on the inbox you used."
          fields={[
            { name: "name", label: "Your name", required: true, autocomplete: "name" },
            { name: "email", label: "Email", type: "email", required: true, autocomplete: "email" },
            { name: "phone", label: "Phone", type: "tel", autocomplete: "tel" },
            { name: "city", label: "City", required: true, autocomplete: "address-level2" },
            { name: "date", label: "Preferred date", type: "date" },
            { name: "guestCount", label: "Guest count", type: "number", required: true },
            {
              name: "package",
              label: "Package",
              type: "select",
              options: partyPackages.map((item) => ({
                value: item.slug,
                label: item.name,
              })),
            },
            {
              name: "venue",
              label: "Where",
              type: "select",
              options: [
                { value: "home", label: "Home" },
                { value: "garden", label: "Garden" },
                { value: "office", label: "Office" },
                { value: "venue", label: "Hired venue" },
                { value: "other", label: "Somewhere else" },
              ],
            },
            {
              name: "message",
              label: "The occasion",
              type: "textarea",
              placeholder: "A birthday. A quiet Thursday. A team that needs a better afternoon.",
            },
          ]}
        />
      </section>
    </>
  );
}
