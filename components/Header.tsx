"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";

const doors = [
  { href: "/parties", label: "Parties" },
  { href: "/shop", label: "Shop" },
  { href: "/hospitality", label: "Hospitality" },
];

const extra = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const { count, setOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-linen/90 backdrop-blur-md">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-forest focus:px-3 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link
          href="/"
          className="group min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <p className="font-display text-[1.35rem] leading-none text-forest md:text-[1.55rem]">
            The Traveling Tea Party
          </p>
          <p className="mt-1 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-gold">
            Tea, brought to the table
          </p>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex"
        >
          {doors.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[0.78rem] font-semibold uppercase tracking-[0.18em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                isActive(pathname, item.href)
                  ? "text-forest"
                  : "text-muted hover:text-forest"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <span className="h-4 w-px bg-forest/15" aria-hidden />
          {extra.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[0.78rem] font-medium uppercase tracking-[0.16em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                isActive(pathname, item.href)
                  ? "text-forest"
                  : "text-muted hover:text-forest"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-cream px-3 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:border-gold hover:bg-parchment focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-label={`Open basket, ${count} ${count === 1 ? "item" : "items"}`}
          >
            <BasketIcon />
            <span className="tabular-nums">{count}</span>
          </button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav"
          className="border-t border-forest/10 bg-linen px-5 py-6 lg:hidden"
        >
          <p className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold">
            The three doors
          </p>
          <nav aria-label="Mobile" className="grid gap-2">
            {doors.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3 py-3 font-display text-2xl text-forest ${
                  isActive(pathname, item.href) ? "bg-parchment" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid gap-1 border-t border-forest/10 pt-3">
              {extra.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-sm uppercase tracking-[0.16em] text-muted"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function BasketIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M2.2 5.2h11.6l-.8 7.1a1.4 1.4 0 0 1-1.4 1.2H4.4a1.4 1.4 0 0 1-1.4-1.2L2.2 5.2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M5.2 5.1 6.3 2.4h3.4l1.1 2.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      {open ? (
        <path d="M4 4l10 10M14 4 4 14" stroke="currentColor" strokeWidth="1.5" />
      ) : (
        <path
          d="M3 5h12M3 9h12M3 13h8"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      )}
    </svg>
  );
}
