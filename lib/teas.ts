export type TeaType = "black" | "green" | "oolong" | "herbal";

export type TeaSize = {
  id: "small" | "large";
  label: string;
  weight: string;
  price: number;
};

export type Tea = {
  slug: string;
  name: string;
  type: TeaType;
  origin: string;
  story: string;
  tastingNotes: string[];
  steep: string;
  sizes: [TeaSize, TeaSize];
};

export const teaTypes: { id: TeaType; label: string }[] = [
  { id: "black", label: "Black" },
  { id: "green", label: "Green" },
  { id: "oolong", label: "Oolong" },
  { id: "herbal", label: "Herbal" },
];

export const teas: Tea[] = [
  {
    slug: "imperial-earl-grey",
    name: "Imperial Earl Grey",
    type: "black",
    origin: "Ceylon high grown, finished with Calabrian bergamot",
    story:
      "A breakfast tea with manners. Bright citrus over a clean, coppery Ceylon. The one we pour first when a table is still waking up.",
    tastingNotes: ["bergamot", "orange peel", "malt"],
    steep: "4 minutes at 95°C. Milk if you like. A thin slice of lemon if you do not.",
    sizes: [
      { id: "small", label: "50g tin", weight: "50g", price: 18 },
      { id: "large", label: "250g pouch", weight: "250g", price: 64 },
    ],
  },
  {
    slug: "assam-morning",
    name: "Assam Morning",
    type: "black",
    origin: "Brahmaputra valley, Assam",
    story:
      "Golden-tip Assam with a cocoa depth. Built for a proper first pot, and for hotels that want breakfast tea to taste like a decision.",
    tastingNotes: ["malt", "cocoa", "warm bread"],
    steep: "4 minutes at 95°C. Takes milk without fading.",
    sizes: [
      { id: "small", label: "50g tin", weight: "50g", price: 16 },
      { id: "large", label: "250g pouch", weight: "250g", price: 56 },
    ],
  },
  {
    slug: "yunnan-gold",
    name: "Yunnan Gold",
    type: "black",
    origin: "Fengqing, Yunnan",
    story:
      "Bud-heavy black tea, honeyed and a little camphor. Evening tea for people who say they do not drink tea in the evening.",
    tastingNotes: ["honey", "sweet potato", "camphor"],
    steep: "3 to 4 minutes at 90°C. Better without milk.",
    sizes: [
      { id: "small", label: "50g tin", weight: "50g", price: 22 },
      { id: "large", label: "250g pouch", weight: "250g", price: 78 },
    ],
  },
  {
    slug: "lapsang-campfire",
    name: "Lapsang Campfire",
    type: "black",
    origin: "Wuyi mountains, smoked over pine",
    story:
      "Pine smoke, dried longan, a leather armchair. Used sparingly in tastings. Loved fiercely by the people who love it.",
    tastingNotes: ["pine smoke", "longan", "cedar"],
    steep: "3 minutes at 95°C. A short steep keeps the smoke in its place.",
    sizes: [
      { id: "small", label: "50g tin", weight: "50g", price: 20 },
      { id: "large", label: "250g pouch", weight: "250g", price: 70 },
    ],
  },
  {
    slug: "dragon-well",
    name: "Dragon Well",
    type: "green",
    origin: "Hangzhou, Zhejiang",
    story:
      "Pan-fired, flat-leaf, chestnut-sweet. The green we bring when someone says they do not like green tea.",
    tastingNotes: ["roasted chestnut", "fresh soy", "orchid"],
    steep: "2 minutes at 80°C. Cooler water, shorter time. It rewards attention.",
    sizes: [
      { id: "small", label: "50g tin", weight: "50g", price: 24 },
      { id: "large", label: "250g pouch", weight: "250g", price: 86 },
    ],
  },
  {
    slug: "uji-sencha",
    name: "Uji Sencha",
    type: "green",
    origin: "Uji, Kyoto prefecture",
    story:
      "Steam, sweet grass, a little marine snap. The garden tea. Pours a vivid jade that looks like it means it.",
    tastingNotes: ["sweet grass", "sea air", "spinach"],
    steep: "90 seconds at 75°C. Second infusion a touch hotter.",
    sizes: [
      { id: "small", label: "50g tin", weight: "50g", price: 22 },
      { id: "large", label: "250g pouch", weight: "250g", price: 80 },
    ],
  },
  {
    slug: "iron-goddess",
    name: "Iron Goddess",
    type: "oolong",
    origin: "Anxi, Fujian",
    story:
      "Tieguanyin with a real orchid line. Rolled tight, opened in the pot. The tea we use to show a room what oolong is for.",
    tastingNotes: ["orchid", "lilac", "baked sugar"],
    steep: "Gongfu if you can. Or 3 minutes at 90°C in a pot.",
    sizes: [
      { id: "small", label: "50g tin", weight: "50g", price: 26 },
      { id: "large", label: "250g pouch", weight: "250g", price: 92 },
    ],
  },
  {
    slug: "ali-shan-mist",
    name: "Ali Shan Mist",
    type: "oolong",
    origin: "Ali Shan, Taiwan",
    story:
      "High mountain oolong, cream and gardenia. Soft enough for a late lunch, serious enough for a sommelier.",
    tastingNotes: ["cream", "gardenia", "sugarcane"],
    steep: "3 minutes at 90°C. Leaves can be steeped three times easily.",
    sizes: [
      { id: "small", label: "50g tin", weight: "50g", price: 28 },
      { id: "large", label: "250g pouch", weight: "250g", price: 98 },
    ],
  },
  {
    slug: "chamomile-field",
    name: "Chamomile Field",
    type: "herbal",
    origin: "Nile delta, Egypt",
    story:
      "Whole flower heads, apple-sweet and golden. The last pot of the night, when the linen is a little creased and no one is in a hurry.",
    tastingNotes: ["apple", "honey", "hay"],
    steep: "5 minutes at a full boil. Cover the pot.",
    sizes: [
      { id: "small", label: "50g tin", weight: "50g", price: 14 },
      { id: "large", label: "250g pouch", weight: "250g", price: 48 },
    ],
  },
  {
    slug: "garden-mint",
    name: "Garden Mint",
    type: "herbal",
    origin: "Peppermint and spearmint, blended in our kitchen",
    story:
      "Two mints, no sugar, no drama. The pot we send to tables that have already had enough wine.",
    tastingNotes: ["peppermint", "spearmint", "cool earth"],
    steep: "4 to 5 minutes at a full boil.",
    sizes: [
      { id: "small", label: "50g tin", weight: "50g", price: 14 },
      { id: "large", label: "250g pouch", weight: "250g", price: 46 },
    ],
  },
  {
    slug: "rose-evening",
    name: "Rose Evening",
    type: "herbal",
    origin: "Damask rose, hibiscus, and dried apple",
    story:
      "A deep rose cup that looks like a jewel and drinks like a digestif. The theatrical one. We pour it last on purpose.",
    tastingNotes: ["rose petal", "hibiscus", "dried apple"],
    steep: "5 minutes at a full boil. Beautiful over ice if the day asks for it.",
    sizes: [
      { id: "small", label: "50g tin", weight: "50g", price: 16 },
      { id: "large", label: "250g pouch", weight: "250g", price: 54 },
    ],
  },
];

export function getTea(slug: string) {
  return teas.find((tea) => tea.slug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(price);
}

export function typeWash(type: TeaType) {
  switch (type) {
    case "black":
      return "bg-forest text-cream";
    case "green":
      return "bg-moss text-cream";
    case "oolong":
      return "bg-gold text-forest-deep";
    case "herbal":
      return "bg-rose text-cream";
  }
}
