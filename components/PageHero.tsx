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
    <div className="border-b border-forest/10 bg-parchment/50">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">
          {kicker}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl leading-[0.95] text-forest md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{lede}</p>
      </div>
    </div>
  );
}
