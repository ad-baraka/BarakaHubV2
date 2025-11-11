import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, date, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const newJoiners = pgTable("new_joiners", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  position: text("position").notNull(),
  department: text("department").notNull(),
  startDate: date("start_date").notNull(),
  salary: decimal("salary", { precision: 10, scale: 2 }).notNull(),
  equityShares: text("equity_shares"),
  vestingYears: text("vesting_years"),
  offerLetterStatus: text("offer_letter_status").notNull().default("pending"),
  contractStatus: text("contract_status").notNull().default("pending"),
  esopStatus: text("esop_status").notNull().default("pending"),
  docusignEnvelopeId: text("docusign_envelope_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertNewJoinerSchema = createInsertSchema(newJoiners).omit({
  id: true,
  createdAt: true,
  offerLetterStatus: true,
  contractStatus: true,
  esopStatus: true,
  docusignEnvelopeId: true,
});

export type InsertNewJoiner = z.infer<typeof insertNewJoinerSchema>;
export type NewJoiner = typeof newJoiners.$inferSelect;
