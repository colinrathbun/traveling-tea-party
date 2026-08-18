"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/teas";

export function CartDrawer() {
  const { lines, count, subtotal, setQuantity, remove, open, setOpen } = useCart();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 bg-forest-deep/40"
        aria-label="Close basket"
        onClick={() => setOpen(false)}
      />
      <aside
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-linen shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="basket-title"
      >
        <div className="flex items-center justify-between border-b border-forest/10 px-5 py-5">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold">
              The shop
            </p>
            <h2 id="basket-title" className="font-display text-3xl text-forest">
              Basket
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-full border border-forest/15 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {lines.length === 0 ? (
            <p className="text-muted">
              Your basket is empty. The shop has tins for the cupboard and pouches
              for hosts.
            </p>
          ) : (
            <ul className="space-y-4">
              {lines.map((line) => (
                <li
                  key={line.key}
                  className="flex items-start justify-between gap-4 border-b border-forest/10 pb-4"
                >
                  <div>
                    <p className="font-display text-xl text-forest">{line.name}</p>
                    <p className="text-sm text-muted">{line.sizeLabel}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <label className="sr-only" htmlFor={`qty-${line.key}`}>
                        Quantity for {line.name}
                      </label>
                      <input
                        id={`qty-${line.key}`}
                        type="number"
                        min={1}
                        max={24}
                        value={line.quantity}
                        onChange={(event) =>
                          setQuantity(line.key, Number(event.target.value))
                        }
                        className="w-16 rounded-md border border-forest/15 bg-cream px-2 py-1 text-sm text-forest"
                      />
                      <button
                        type="button"
                        onClick={() => remove(line.key)}
                        className="text-xs uppercase tracking-[0.14em] text-rose hover:text-forest"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="tabular-nums text-forest">
                    {formatPrice(line.price * line.quantity)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-forest/10 px-5 py-5">
          <div className="mb-4 flex items-end justify-between">
            <p className="text-sm uppercase tracking-[0.16em] text-muted">
              {count} {count === 1 ? "item" : "items"}
            </p>
            <p className="font-display text-3xl text-forest">
              {formatPrice(subtotal)}
            </p>
          </div>
          <Link
            href="/order"
            onClick={() => setOpen(false)}
            className="btn-primary w-full text-center"
          >
            Request this order
          </Link>
          <p className="mt-3 text-center text-xs leading-relaxed text-muted">
            No card taken here. Send the order and Colin will confirm stock and
            shipping.
          </p>
        </div>
      </aside>
    </div>
  );
}
