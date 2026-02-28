import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const auth = pgTable("auth", {
  id: integer().primaryKey().generatedByDefaultAsIdentity(),
  passwordHash: varchar("password_hash").notNull(),
})

