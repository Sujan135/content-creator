import { integer, pgTable, varchar } from "drizzle-orm/pg-core";
import { auth } from "./auth";

export const user = pgTable("user", {
  id: integer().primaryKey().generatedByDefaultAsIdentity(),
  username: varchar().notNull().unique(),
  authId: integer("auth_id").notNull().references(() => auth.id),
})
