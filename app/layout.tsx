import type { Metadata } from "next";
import { Figtree, Fraunces } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Providers } from "@/components/Providers";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://travelingteaparty.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Traveling Tea Party",
    template: "%s · The Traveling Tea Party",
  },
  description:
    "A proper tea party that comes to you. Live tastings, loose tea for home and hosts, and hospitality programs for hotels and restaurants.",
  openGraph: {
    title: "The Traveling Tea Party",
    description:
      "Colin Rathbun brings linen, brass, garden roses, and serious tea to homes, gardens, offices, and hotels.",
    type: "website",
    locale: "en_US",
    siteName: "The Traveling Tea Party",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${figtree.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream font-sans text-forest">
        <Providers>
          <Header />
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
