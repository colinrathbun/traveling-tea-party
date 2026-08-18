import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Write to book a traveling tea party, ask about the shop, or start a hospitality program.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Write"
        title="Contact & bookings"
        lede="A party, a wholesale note, a simple hello. Use the form. Colin reads them."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 md:px-8">
        <div className="space-y-6">
          <div className="rounded-2xl border border-forest/10 bg-linen p-6">
            <h2 className="font-display text-2xl text-forest">Book a party</h2>
            <p className="mt-2 text-muted">
              Dates, guest counts, and the shape of the room live on the parties
              page. Start there if you already know you want a table.
            </p>
            <Link href="/parties#book" className="btn-primary mt-5">
              Party inquiry
            </Link>
          </div>
          <div className="rounded-2xl border border-forest/10 bg-linen p-6">
            <h2 className="font-display text-2xl text-forest">Hotels & restaurants</h2>
            <p className="mt-2 text-muted">
              Programs are scoped with F&B and general managers. The hospitality
              form asks the useful questions first.
            </p>
            <Link href="/hospitality" className="btn-ghost mt-5">
              Hospitality inquiry
            </Link>
          </div>
        </div>
        <InquiryForm
          kind="contact"
          submitLabel="Send the note"
          successTitle="It arrived."
          successBody="Expect a reply from Colin, usually within two working days."
          fields={[
            { name: "name", label: "Your name", required: true, autocomplete: "name" },
            { name: "email", label: "Email", type: "email", required: true, autocomplete: "email" },
            { name: "phone", label: "Phone", type: "tel", autocomplete: "tel" },
            {
              name: "subject",
              label: "About",
              type: "select",
              options: [
                { value: "party", label: "A party or tasting" },
                { value: "shop", label: "The shop" },
                { value: "hospitality", label: "Hospitality" },
                { value: "other", label: "Something else" },
              ],
            },
            {
              name: "message",
              label: "Your note",
              type: "textarea",
              required: true,
            },
          ]}
        />
      </section>
    </>
  );
}
