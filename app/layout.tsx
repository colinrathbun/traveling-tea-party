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
    default: "The Travelling Tea Party",
    template: "%s · The Travelling Tea Party",
  },
  description:
    "We arrive with the leaves. You keep the evening. Live tastings, loose tea for the cupboard, and hospitality programs for hotels and restaurants.",
  openGraph: {
    title: "The Travelling Tea Party",
    description:
      "Colin Rathbun brings a traveling cupboard of strange and gentle teas to homes, tents, offices, and hotels.",
    type: "website",
    locale: "en_US",
    siteName: "The Travelling Tea Party",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${figtree.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink font-sans text-cream">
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
