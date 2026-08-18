"use client";

import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/teas";

export default function OrderPage() {
  const { lines, subtotal, count, clear, setQuantity, remove } = useCart();

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">
        The shop
      </p>
      <h1 className="mt-2 font-display text-5xl text-forest">Request this order</h1>
      <p className="mt-4 max-w-xl text-muted">
        No card is taken on this site. Send the basket and your address. Colin
        confirms stock, shipping, and a total before anything is packed.
      </p>

      {lines.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-forest/10 bg-linen p-8">
          <p className="text-muted">The basket is empty.</p>
          <Link href="/shop" className="btn-primary mt-5">
            Return to the shop
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <ul className="space-y-4">
              {lines.map((line) => (
                <li
                  key={line.key}
                  className="flex items-start justify-between gap-4 border-b border-forest/10 pb-4"
                >
                  <div>
                    <p className="font-display text-2xl text-forest">{line.name}</p>
                    <p className="text-sm text-muted">{line.sizeLabel}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <label className="sr-only" htmlFor={`order-${line.key}`}>
                        Quantity for {line.name}
                      </label>
                      <input
                        id={`order-${line.key}`}
                        type="number"
                        min={1}
                        max={24}
                        value={line.quantity}
                        onChange={(event) =>
                          setQuantity(line.key, Number(event.target.value))
                        }
                        className="field-input max-w-20"
                      />
                      <button
                        type="button"
                        onClick={() => remove(line.key)}
                        className="text-xs uppercase tracking-[0.14em] text-rose"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="tabular-nums">{formatPrice(line.price * line.quantity)}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-display text-4xl text-forest">
              {formatPrice(subtotal)}
              <span className="ml-3 text-base text-muted">
                {count} {count === 1 ? "item" : "items"}
              </span>
            </p>
          </div>
          <InquiryForm
            kind="shop"
            items={lines.map((line) => ({
              slug: line.slug,
              name: line.name,
              size: line.sizeLabel,
              quantity: line.quantity,
              price: line.price,
            }))}
            onSuccess={clear}
            submitLabel="Send the order inquiry"
            successTitle="The order is with Colin."
            successBody="You will get a note with availability, shipping, and the total to pay. Nothing is charged yet."
            fields={[
              { name: "name", label: "Your name", required: true, autocomplete: "name" },
              { name: "email", label: "Email", type: "email", required: true, autocomplete: "email" },
              { name: "phone", label: "Phone", type: "tel", autocomplete: "tel" },
              {
                name: "address",
                label: "Shipping address",
                type: "textarea",
                autocomplete: "street-address",
              },
              {
                name: "message",
                label: "A note with the order",
                type: "textarea",
                placeholder: "A gift. A hotel storeroom. Leave it on the stoop.",
              },
            ]}
          />
        </div>
      )}
    </div>
  );
}
