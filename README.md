# The Travelling Tea Party

A production-ready Next.js site for Colin Rathbun's tea business. One brand, three doors, one table.

The original GitHub stub described it as mobile tea parties, shop, and hospitality programs. This app is that site.

## The three doors

1. Parties and Tastings (/parties): live tea parties and tastings at homes, venues, offices, gardens.
2. Shop (/shop): loose tea, 50g tins for home and 250g pouches for hosts.
3. Hospitality (/hospitality): guest-room tea, restaurant service, staff training, wholesale.

## Forms and the cart

Booking, hospitality, contact, and shop order inquiries POST to /api/inquiries. The handler validates the payload and appends JSON to data/inquiries.json. If the project directory is not writable, it falls back to /tmp/traveling-tea-party-inquiries.json. The UI shows a real success state.

The shop uses a client-side basket stored in localStorage. Checkout is an order inquiry, not Stripe.

## Starter catalog

The tea list in lib/teas.ts is a starter menu. Colin will replace it with real inventory, lots, and prices. That note lives here only. The customer UI treats the menu as the current shop.

## Deploy notes

Import the GitHub repo into Vercel. Next.js preset. Optional NEXT_PUBLIC_SITE_URL.

## Stack

Next.js App Router, TypeScript, Tailwind CSS 4, Bun. No CMS, no Stripe.

## Brand notes

Display font: Fraunces. Body font: Figtree. Dusk ink, brass gold, pomegranate wine, apricot dust, cream. Brand spelling: Travelling (two Ls).

## Run locally
Install dependencies then start the Next.js dev server.
