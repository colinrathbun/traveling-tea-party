import type { MetadataRoute } from "next";
import { teas } from "@/lib/teas";

const site = process.env.NEXT_PUBLIC_SITE_URL ?? "https://travelingteaparty.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/parties", "/shop", "/hospitality", "/about", "/contact", "/order"].map(
    (path) => ({
      url: `${site}${path}`,
      lastModified: new Date(),
    }),
  );
  const teaRoutes = teas.map((tea) => ({
    url: `${site}/shop/${tea.slug}`,
    lastModified: new Date(),
  }));
  return [...staticRoutes, ...teaRoutes];
}
