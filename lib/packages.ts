export type PartyPackage = {
  slug: string;
  roman: string;
  name: string;
  tag: string;
  guests: string;
  duration: string;
  price: string;
  summary: string;
  includes: string[];
};

export const partyPackages: PartyPackage[] = [
  {
    slug: "intimate",
    roman: "I",
    name: "Intimate",
    tag: "A parlor service",
    guests: "4 to 8 guests",
    duration: "Two and a half hours",
    price: "From $85 a guest",
    summary:
      "The small table. Close conversation, one pot after another, and enough theater to make a Tuesday feel kept.",
    includes: [
      "Full table setting for each guest",
      "Two teas chosen with you in advance",
      "Savory and sweet course, or we work with your cook",
      "Brass, porcelain, lantern light, and the teas for the night",
    ],
  },
  {
    slug: "celebration",
    roman: "II",
    name: "Celebration",
    tag: "The full table",
    guests: "10 to 22 guests",
    duration: "Three hours",
    price: "From $72 a guest",
    summary:
      "Birthdays, anniversaries, the long lunch after a wedding. A room that looks like it has always known how to host.",
    includes: [
      "Seated service for the whole party",
      "Three teas, paced through the afternoon",
      "Canapé menu or coordination with your caterer",
      "Setup, service, and a quiet strike at the end",
    ],
  },
  {
    slug: "tasting-flight",
    roman: "III",
    name: "Tasting Flight",
    tag: "Five teas, guided",
    guests: "6 to 14 guests",
    duration: "Two hours",
    price: "From $95 a guest",
    summary:
      "Less party, more pour. A guided flight for people who want to taste with their attention switched on.",
    includes: [
      "Five teas across type and origin",
      "Tasting notes at each place",
      "Water at the right heat, milk, lemon, honey",
      "A short lesson in how to keep doing this at home",
    ],
  },
];

export function getPackage(slug: string) {
  return partyPackages.find((item) => item.slug === slug);
}
