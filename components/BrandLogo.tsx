export function BrandLogo({
  variant = "gold",
  className = "h-10 w-auto max-w-[200px] object-contain object-left md:h-12 md:max-w-[240px]",
}: {
  variant?: "gold" | "ink";
  className?: string;
}) {
  const src = variant === "gold" ? "/brand/logo-gold.png" : "/brand/logo.png";
  return (
    <img
      src={src}
      alt="The Travelling Tea Party"
      width={1258}
      height={614}
      className={className}
    />
  );
}
