import { drizzle } from "drizzle-orm/node-postgres";
import { defineRelations } from "drizzle-orm/relations";
import { auth } from "./schemas/auth";
import { user } from "./schemas/user";
import { Pool } from "pg";

const relations = defineRelations({ auth, user }, (r) => ({
  user: {
    authentication: r.one.auth({
      from: r.user.authId,
      to: r.auth.id,
    }),
  },
}));

const pool = new Pool({
  host: process.env.POSTGRES_HOST!,
  port: parseInt(process.env.POSTGRES_PORT!, 10),
  user: process.env.POSTGRES_USERNAME!,
  password: process.env.POSTGRES_PASSWORD!,
  database: process.env.POSTGRES_DB!,
  ssl: false,
});

export const db = drizzle({
  client: pool,
  relations,
});
