import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  colour: text("colour").notNull(),
  colourHex: text("colour_hex").notNull(),
  priceLabel: text("price_label").notNull(),
  image: text("image").notNull(),
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  details: text("details").array().notNull().default([]),
  sizes: text("sizes").array().notNull().default([]),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const newsletterSubscribers = pgTable(
  "newsletter_subscribers",
  {
    id: serial("id").primaryKey(),
    email: text("email").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [uniqueIndex("newsletter_email_unique").on(table.email)]
);

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type ProductRow = typeof products.$inferSelect;
