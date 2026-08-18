import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "For Hotels & Restaurants",
  description:
    "Guest-room tea, restaurant service, staff training, and wholesale for hotels and restaurants that want a serious tea program.",
};

const programs = [
  {
    title: "Guest-room tea",
    body: "A tray that does not look like a courtesy basket. Two or three teas, a proper kettle or infuser, notes a guest will actually read. Turndown, if you want it.",
  },
  {
    title: "Restaurant service",
    body: "A tea list that belongs next to the wine list. Pairings for dessert, a digestif pot, the rare lunch service that is not an afterthought.",
  },
  {
    title: "Staff training",
    body: "Ninety minutes that changes how a room pours. Water, time, vessels, language. Enough for a host to look sure-footed.",
  },
  {
    title: "Wholesale",
    body: "The shop, in hospitality sizes. Consistent lots, tasting notes for your team, and a reorder that does not require a tea person on payroll.",
  },
];

export default function HospitalityPage() {
  return (
    <>
      <PageHero
        kicker="Door three"
        title="For hotels & restaurants"
        lede="A seriously good tea experience for guests, without hiring a tea person. Built with general managers and F&B directors who are tired of the dusty box on the amenity tray."
      />

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          {programs.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-forest/10 bg-linen p-6"
            >
              <h2 className="font-display text-3xl text-forest">{item.title}</h2>
              <p className="mt-3 text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-moss text-cream">
        <div className="mx-auto max-w-3xl px-5 py-14 md:px-8">
          <h2 className="font-display text-4xl">Why this works</h2>
          <p className="mt-4 leading-relaxed text-cream/80">
            Most hotel tea is a cost line. It tastes like one. Guests notice.
            A small, considered program costs less than a mediocre wine-by-the-glass
            swap and does more for the room. Colin designs it, trains the team,
            and keeps the cupboard honest.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
        <div>
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">
            For F&B and GMs
          </p>
          <h2 className="mt-2 font-display text-4xl text-forest">Start a program</h2>
          <p className="mt-4 max-w-md text-muted">
            Tell us the property, the rooms that matter, and whether you want
            trays, a list, training, or all three. A tasting can be arranged on site.
          </p>
        </div>
        <InquiryForm
          kind="hospitality"
          submitLabel="Send the hospitality inquiry"
          successTitle="Received. The property is on the list."
          successBody="Colin will reply with a short set of questions and, if it fits, a date to taste on site."
          fields={[
            { name: "name", label: "Your name", required: true, autocomplete: "name" },
            {
              name: "role",
              label: "Role",
              type: "select",
              required: true,
              options: [
                { value: "gm", label: "General manager" },
                { value: "fb", label: "F&B director" },
                { value: "chef", label: "Chef or restaurant lead" },
                { value: "rooms", label: "Rooms or amenities" },
                { value: "other", label: "Other" },
              ],
            },
            { name: "property", label: "Property or restaurant", required: true },
            { name: "email", label: "Email", type: "email", required: true, autocomplete: "email" },
            { name: "phone", label: "Phone", type: "tel", autocomplete: "tel" },
            { name: "city", label: "City" },
            {
              name: "interest",
              label: "Interest",
              type: "select",
              options: [
                { value: "guest-room", label: "Guest-room tea" },
                { value: "restaurant", label: "Restaurant service" },
                { value: "training", label: "Staff training" },
                { value: "wholesale", label: "Wholesale" },
                { value: "all", label: "A full program" },
              ],
            },
            {
              name: "message",
              label: "What you want the guest to feel",
              type: "textarea",
            },
          ]}
        />
      </section>
    </>
  );
}
