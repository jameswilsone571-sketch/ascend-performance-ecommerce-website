import { db } from "@/db";
import {
  contactMessages,
  newsletterSubscribers,
  products,
  type ProductRow,
} from "@/db/schema";
import { CATALOG, type Product } from "@/lib/products";

function rowToProduct(row: ProductRow): Product {
  const match = CATALOG.find((p) => p.slug === row.slug);
  return {
    slug: row.slug,
    name: row.name,
    category: row.category as Product["category"],
    colour: row.colour,
    colourHex: row.colourHex,
    priceLabel: row.priceLabel,
    image: row.image,
    tagline: row.tagline,
    description: row.description,
    details: row.details ?? [],
    sizes: row.sizes ?? [],
    sortOrder: row.sortOrder,
    brand: match?.brand ?? [],
  };
}

/**
 * Reads the catalogue from Postgres, seeding it on first run so the storefront
 * is never empty in a fresh environment.
 */
export async function getProducts(): Promise<Product[]> {
  try {
    const rows = await db.select().from(products).orderBy(products.sortOrder);
    if (rows.length > 0) return rows.map(rowToProduct);

    for (const p of CATALOG) {
      await db
        .insert(products)
        .values({
          slug: p.slug,
          name: p.name,
          category: p.category,
          colour: p.colour,
          colourHex: p.colourHex,
          priceLabel: p.priceLabel,
          image: p.image,
          tagline: p.tagline,
          description: p.description,
          details: p.details,
          sizes: p.sizes,
          sortOrder: p.sortOrder,
        })
        .onConflictDoNothing();
    }
    const seeded = await db.select().from(products).orderBy(products.sortOrder);
    return seeded.map(rowToProduct);
  } catch (error) {
    // Never let a database hiccup take the storefront down.
    console.error("Catalogue read failed, falling back to static data:", error);
    return CATALOG;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const all = await getProducts();
  return all.find((p) => p.slug === slug);
}

export async function saveNewsletterSubscriber(email: string): Promise<void> {
  await db
    .insert(newsletterSubscribers)
    .values({ email })
    .onConflictDoNothing();
}

export async function saveContactMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<void> {
  await db.insert(contactMessages).values(input);
}
