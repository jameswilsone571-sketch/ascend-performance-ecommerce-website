export type BrandOverlay = {
  x: number;
  y: number;
  w: number;
  kind: "wordmark" | "mark";
  rotate?: number;
};

export type Product = {
  slug: string;
  name: string;
  category: "T-Shirts" | "Hoodies" | "Shorts" | "Accessories";
  colour: string;
  colourHex: string;
  priceLabel: string;
  image: string;
  tagline: string;
  description: string;
  details: string[];
  sizes: string[];
  sortOrder: number;
  brand: BrandOverlay[];
};

/** Placeholder shown wherever pricing has not yet been confirmed by the client. */
export const PRICE_PENDING = "£ —";
export const PRICE_NOTE = "Awaiting confirmation";

export const SIZES_APPAREL = ["S", "M", "L", "XL", "XXL"];
export const SIZES_ACCESSORY = ["One size"];

export const CATALOG: Product[] = [
  {
    slug: "ascend-performance-shorts-black",
    name: "ASCEND Performance Shorts",
    category: "Shorts",
    colour: "Black",
    colourHex: "#101010",
    priceLabel: PRICE_PENDING,
    image: "/images/p-shorts.jpg",
    tagline: "Built to move. Nothing extra.",
    description:
      "The ASCEND Performance Shorts — black. A clean, minimal training short carrying the ASCEND PERFORMANCE wordmark on the left leg. Front and back views are shown so you can see the full garment before launch pricing is confirmed.",
    details: [
      "Elasticated waistband with flat drawcord",
      "Zip side pockets",
      "ASCEND PERFORMANCE wordmark on the left leg",
      "Front and back views shown",
    ],
    sizes: SIZES_APPAREL,
    sortOrder: 1,
    brand: [{ x: 35, y: 71, w: 9, kind: "wordmark" }],
  },
  {
    slug: "ascend-performance-hoodie-black",
    name: "ASCEND Performance Hoodie",
    category: "Hoodies",
    colour: "Black",
    colourHex: "#0d0d0d",
    priceLabel: PRICE_PENDING,
    image: "/images/p-hoodie.jpg",
    tagline: "Warm-up. Cool-down. Every day.",
    description:
      "The ASCEND Performance Hoodie — black. Wordmark across the chest, AP monogram on the upper back, and a structured hood with flat drawcords. Part of the opening men's collection.",
    details: [
      "Structured hood with flat drawcords",
      "Kangaroo pocket",
      "ASCEND PERFORMANCE wordmark on the chest",
      "AP monogram on the upper back",
    ],
    sizes: SIZES_APPAREL,
    sortOrder: 2,
    brand: [
      { x: 30, y: 34, w: 10, kind: "wordmark" },
      { x: 73.5, y: 34, w: 10, kind: "mark" },
    ],
  },
  {
    slug: "ascend-performance-training-t-shirt-black",
    name: "ASCEND Performance Training T-Shirt",
    category: "T-Shirts",
    colour: "Black",
    colourHex: "#0d0d0d",
    priceLabel: PRICE_PENDING,
    image: "/images/p-tee-black.jpg",
    tagline: "The everyday training layer.",
    description:
      "The ASCEND Performance Training T-Shirt — black. Raglan sleeve construction, chest wordmark and the AP monogram across the upper back. Designed as the core piece of the men's collection.",
    details: [
      "Raglan sleeve construction",
      "Crew neckline with AP neck label",
      "ASCEND PERFORMANCE wordmark on the chest",
      "AP monogram on the upper back",
    ],
    sizes: SIZES_APPAREL,
    sortOrder: 3,
    brand: [
      { x: 31, y: 30, w: 10, kind: "wordmark" },
      { x: 73, y: 21, w: 10, kind: "mark" },
    ],
  },
  {
    slug: "ascend-performance-training-t-shirt-charcoal",
    name: "ASCEND Performance Training T-Shirt",
    category: "T-Shirts",
    colour: "Charcoal / Grey",
    colourHex: "#5a5c60",
    priceLabel: PRICE_PENDING,
    image: "/images/p-tee-charcoal.jpg",
    tagline: "The same cut, in charcoal.",
    description:
      "The ASCEND Performance Training T-Shirt — charcoal / grey. Identical construction to the black training tee, offered in the second colourway of the opening collection.",
    details: [
      "Raglan sleeve construction",
      "Crew neckline with AP neck label",
      "ASCEND PERFORMANCE wordmark on the chest",
      "AP monogram on the upper back",
    ],
    sizes: SIZES_APPAREL,
    sortOrder: 4,
    brand: [
      { x: 31, y: 30, w: 10, kind: "wordmark" },
      { x: 73, y: 21, w: 10, kind: "mark" },
    ],
  },
  {
    slug: "ascend-performance-cap",
    name: "ASCEND Performance Cap",
    category: "Accessories",
    colour: "Charcoal / Light Grey",
    colourHex: "#4a4c50",
    priceLabel: PRICE_PENDING,
    image: "/images/p-cap.jpg",
    tagline: "Finish the kit.",
    description:
      "The ASCEND Performance Cap — charcoal and light grey with contrast peak piping and a metal AP side pin. Embroidered ASCEND PERFORMANCE branding to the front panel.",
    details: [
      "Six-panel construction with curved peak",
      "Contrast white piping along the peak",
      "Embroidered ASCEND PERFORMANCE branding",
      "AP metal pin to the side panel",
    ],
    sizes: SIZES_ACCESSORY,
    sortOrder: 5,
    brand: [{ x: 41, y: 37, w: 16, kind: "wordmark", rotate: -4 }],
  },
];

export function getProduct(slug: string): Product | undefined {
  return CATALOG.find((p) => p.slug === slug);
}

export function relatedProducts(slug: string, limit = 3): Product[] {
  return CATALOG.filter((p) => p.slug !== slug).slice(0, limit);
}

/** Every placeholder note the client must replace before launch. */
export const EDITABLE_PLACEHOLDERS = {
  price: PRICE_PENDING,
  businessEmail: "hello@ascendperformance.co.uk — placeholder, to be confirmed",
  socials: "@ascendperformance — placeholder handle",
};
