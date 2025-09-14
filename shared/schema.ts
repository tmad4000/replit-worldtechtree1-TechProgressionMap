import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, uuid } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const technologies = pgTable("technologies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  status: text("status").notNull(), // 'historical', 'current', 'future'
  year: integer("year"),
  icon: text("icon"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const techDependencies = pgTable("tech_dependencies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  techId: varchar("tech_id").notNull().references(() => technologies.id, { onDelete: "cascade" }),
  dependsOnId: varchar("depends_on_id").notNull().references(() => technologies.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  uniqueDependency: sql`UNIQUE (${table.techId}, ${table.dependsOnId})`,
  noSelfDependency: sql`CHECK (${table.techId} != ${table.dependsOnId})`,
}));

export const techContributions = pgTable("tech_contributions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  techId: varchar("tech_id").notNull().references(() => technologies.id, { onDelete: "cascade" }),
  userId: varchar("user_id").references(() => users.id, { onDelete: "set null" }),
  contributorName: text("contributor_name"),
  contribution: text("contribution").notNull(),
  verified: boolean("verified").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertTechnologySchema = createInsertSchema(technologies).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  status: z.enum(['historical', 'current', 'future']),
});

export const insertTechDependencySchema = createInsertSchema(techDependencies).omit({
  id: true,
  createdAt: true,
});

export const insertTechContributionSchema = createInsertSchema(techContributions).omit({
  id: true,
  createdAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertTechnology = z.infer<typeof insertTechnologySchema>;
export type Technology = typeof technologies.$inferSelect;

export type InsertTechDependency = z.infer<typeof insertTechDependencySchema>;
export type TechDependency = typeof techDependencies.$inferSelect;

export type InsertTechContribution = z.infer<typeof insertTechContributionSchema>;
export type TechContribution = typeof techContributions.$inferSelect;

// Extended types for frontend
export type TechnologyWithDependencies = Technology & {
  dependencies: string[];
  dependents: string[];
};