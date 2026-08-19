export function PageHero({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <div className="relative overflow-hidden border-b border-gold/20 bg-plum">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 opacity-70"
        style={{
          background:
            "linear-gradient(180deg, transparent, color-mix(in oklab, #d4926a 18%, transparent))",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <p className="kicker">{kicker}</p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl leading-[0.95] text-cream md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{lede}</p>
      </div>
    </div>
  );
}
