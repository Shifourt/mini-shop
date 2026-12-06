export type Category = "Audio" | "Wearables" | "Home" | "Accessories";

export type Product = {
  id: string;
  name: string;
  price: number;
  category: Category;
  rating: number;
  reviews: number;
  description: string;
  gradient: string;
  initials: string;
};

export const CATEGORIES: ("All" | Category)[] = [
  "All",
  "Audio",
  "Wearables",
  "Home",
  "Accessories",
];

// Sample catalogue data only — no real products, no payments.
export const PRODUCTS: Product[] = [
  {
    id: "aurora-headphones",
    name: "Aurora Wireless Headphones",
    price: 129,
    category: "Audio",
    rating: 4.8,
    reviews: 214,
    description:
      "Over-ear wireless headphones with active noise cancelling, 40-hour battery life and soft memory-foam ear cups.",
    gradient: "from-violet-500 to-indigo-600",
    initials: "AH",
  },
  {
    id: "echo-speaker",
    name: "Echo Smart Speaker",
    price: 79,
    category: "Audio",
    rating: 4.6,
    reviews: 158,
    description:
      "Room-filling smart speaker with voice control, rich bass and a compact fabric finish that fits any shelf.",
    gradient: "from-sky-500 to-cyan-500",
    initials: "ES",
  },
  {
    id: "pulse-earbuds",
    name: "Pulse True-Wireless Earbuds",
    price: 59,
    category: "Audio",
    rating: 4.5,
    reviews: 321,
    description:
      "Lightweight earbuds with punchy sound, clear calls, wireless charging and an IPX5 splash-proof rating.",
    gradient: "from-rose-500 to-orange-500",
    initials: "PE",
  },
  {
    id: "studio-mic",
    name: "Studio USB Microphone",
    price: 89,
    category: "Audio",
    rating: 4.7,
    reviews: 96,
    description:
      "Plug-and-play condenser microphone for podcasts, streams and calls, with a built-in pop filter and mute button.",
    gradient: "from-slate-600 to-slate-800",
    initials: "SM",
  },
  {
    id: "halo-watch",
    name: "Halo Fitness Watch",
    price: 149,
    category: "Wearables",
    rating: 4.7,
    reviews: 402,
    description:
      "Fitness watch with heart-rate tracking, sleep insights, GPS and a bright always-on display. 10-day battery.",
    gradient: "from-lime-500 to-emerald-600",
    initials: "HW",
  },
  {
    id: "orbit-band",
    name: "Orbit Activity Band",
    price: 39,
    category: "Wearables",
    rating: 4.4,
    reviews: 187,
    description:
      "Slim activity band that counts steps, tracks workouts and buzzes for calls and messages. 14-day battery.",
    gradient: "from-teal-500 to-emerald-500",
    initials: "OB",
  },
  {
    id: "lumen-lamp",
    name: "Lumen Desk Lamp",
    price: 49,
    category: "Home",
    rating: 4.6,
    reviews: 129,
    description:
      "Adjustable LED desk lamp with warm-to-cool light, three brightness levels and a built-in USB charging port.",
    gradient: "from-amber-400 to-orange-500",
    initials: "LL",
  },
  {
    id: "nest-hub",
    name: "Nest Mini Hub",
    price: 99,
    category: "Home",
    rating: 4.5,
    reviews: 74,
    description:
      "Compact home hub that controls lights and plugs, shows the time and weather, and plays music around the house.",
    gradient: "from-blue-500 to-indigo-600",
    initials: "NH",
  },
  {
    id: "breeze-fan",
    name: "Breeze USB Desk Fan",
    price: 25,
    category: "Home",
    rating: 4.3,
    reviews: 243,
    description:
      "Quiet three-speed desk fan with a tilting head, USB power and a small footprint for any desk or bedside table.",
    gradient: "from-cyan-400 to-sky-600",
    initials: "BF",
  },
  {
    id: "ember-mug",
    name: "Ember Smart Mug",
    price: 45,
    category: "Home",
    rating: 4.4,
    reviews: 88,
    description:
      "Self-heating mug that keeps coffee or tea at your chosen temperature for up to 90 minutes. App controlled.",
    gradient: "from-red-500 to-rose-600",
    initials: "EM",
  },
  {
    id: "trail-backpack",
    name: "Trail Day Backpack",
    price: 69,
    category: "Accessories",
    rating: 4.8,
    reviews: 176,
    description:
      "Water-resistant 20L day pack with a padded laptop sleeve, hidden pocket and comfortable ventilated straps.",
    gradient: "from-emerald-600 to-teal-700",
    initials: "TB",
  },
  {
    id: "volt-charger",
    name: "Volt 65W GaN Charger",
    price: 35,
    category: "Accessories",
    rating: 4.7,
    reviews: 298,
    description:
      "Compact 65W dual USB-C charger that fast-charges a laptop and a phone at the same time. Travel friendly.",
    gradient: "from-yellow-400 to-amber-600",
    initials: "VC",
  },
  {
    id: "slate-keyboard",
    name: "Slate Mechanical Keyboard",
    price: 119,
    category: "Accessories",
    rating: 4.9,
    reviews: 154,
    description:
      "Hot-swappable mechanical keyboard with quiet tactile switches, backlit keys and a solid aluminium frame.",
    gradient: "from-zinc-600 to-zinc-900",
    initials: "SK",
  },
  {
    id: "canvas-mouse",
    name: "Canvas Wireless Mouse",
    price: 29,
    category: "Accessories",
    rating: 4.5,
    reviews: 211,
    description:
      "Silent-click wireless mouse with a comfortable sculpted shape, adjustable DPI and 18-month battery life.",
    gradient: "from-fuchsia-500 to-purple-600",
    initials: "CM",
  },
];

export function formatPrice(n: number): string {
  return `$${n.toFixed(2)}`;
}
