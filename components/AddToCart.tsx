"use client";

import { useState } from "react";
import type { Tea } from "@/lib/teas";
import { formatPrice } from "@/lib/teas";
import { useCart } from "@/lib/cart";

export function AddToCart({ tea }: { tea: Tea }) {
  const { addItem } = useCart();
  const [sizeId, setSizeId] = useState(tea.sizes[0].id);
  const [quantity, setQuantity] = useState(1);
  const size = tea.sizes.find((item) => item.id === sizeId) ?? tea.sizes[0];

  return (
    <div className="lantern-card p-5">
      <fieldset>
        <legend className="field-label mb-3">Size</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {tea.sizes.map((option) => {
            const selected = option.id === sizeId;
            return (
              <label
                key={option.id}
                className={`cursor-pointer border px-4 py-3 transition-colors ${
                  selected
                    ? "border-gold bg-ink"
                    : "border-gold/25 hover:border-gold"
                }`}
              >
                <input
                  type="radio"
                  name="size"
                  value={option.id}
                  checked={selected}
                  onChange={() => setSizeId(option.id)}
                  className="sr-only"
                />
                <p className="font-display text-xl text-cream">{option.label}</p>
                <p className="text-sm text-muted">{formatPrice(option.price)}</p>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-4 grid gap-1.5">
        <label htmlFor="qty" className="field-label">
          Quantity
        </label>
        <input
          id="qty"
          type="number"
          min={1}
          max={24}
          value={quantity}
          onChange={(event) => setQuantity(Math.max(1, Number(event.target.value)))}
          className="field-input max-w-28"
        />
      </div>

      <button
        type="button"
        className="btn-primary mt-5 w-full"
        onClick={() => addItem(tea, size, quantity)}
      >
        Add to basket · {formatPrice(size.price * quantity)}
      </button>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        Tins for the cupboard. Pouches for hosts and hospitality. Orders are
        confirmed by note, not charged on this page.
      </p>
    </div>
  );
}
