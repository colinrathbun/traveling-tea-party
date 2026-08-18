"use client";

import { useMemo, useState } from "react";
import { TeaCard } from "@/components/TeaCard";
import { teaTypes, type Tea, type TeaType } from "@/lib/teas";

export function ShopFilter({ teas }: { teas: Tea[] }) {
  const [type, setType] = useState<TeaType | "all">("all");
  const visible = useMemo(
    () => (type === "all" ? teas : teas.filter((tea) => tea.type === type)),
    [teas, type],
  );

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter by type"
      >
        <FilterChip
          active={type === "all"}
          onClick={() => setType("all")}
          label="All teas"
        />
        {teaTypes.map((item) => (
          <FilterChip
            key={item.id}
            active={type === item.id}
            onClick={() => setType(item.id)}
            label={item.label}
          />
        ))}
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? "tea" : "teas"}
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((tea) => (
          <TeaCard key={tea.slug} tea={tea} />
        ))}
      </div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
        active
          ? "bg-forest text-cream"
          : "border border-forest/15 bg-linen text-forest hover:border-gold"
      }`}
      aria-pressed={active}
    >
      {label}
    </button>
  );
}
