export function BrandLogo({
  variant = "gold",
  className = "h-auto w-64 max-w-[70vw] object-contain object-left md:w-80 lg:w-96",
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
