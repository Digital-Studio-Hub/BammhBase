import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, real, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Products table
export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // 'electronics' or 'clothing'
  price: real("price").notNull(),
  originalPrice: real("original_price"),
  brand: text("brand").notNull(),
  seller: text("seller").notNull(),
  stock: integer("stock").notNull().default(0),
  inStock: boolean("in_stock").notNull().default(true),
  rating: real("rating").default(0),
  reviewCount: integer("review_count").default(0),
  images: text("images").array().notNull(),
  specifications: text("specifications"), // JSON string
  delivery: text("delivery").default("2-5 business days"),
  featured: boolean("featured").default(false),
});

// Contact submissions
export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

// Product schema
export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
});

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

// Contact submission schema
export const insertContactSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  submittedAt: true,
}).extend({
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
});

export type InsertContact = z.infer<typeof insertContactSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;

// Email request schema for ZeptoMail
export const emailRequestSchema = z.object({
  to: z.string().email(),
  toName: z.string(),
  subject: z.string(),
  htmlBody: z.string(),
});

export type EmailRequest = z.infer<typeof emailRequestSchema>;
