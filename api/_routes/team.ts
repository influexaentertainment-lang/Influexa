import { Hono } from "hono";
import { asc } from "drizzle-orm";
import { db, schema } from "../_lib/db.js";
import { toDoc } from "../_lib/serialize.js";

const app = new Hono();

// Public team listing, shown on the marketing site.
app.get("/", async (c) => {
  const rows = await db.select().from(schema.teamMembers).orderBy(asc(schema.teamMembers.displayOrder));
  return c.json(rows.filter((m) => m.active !== false).map(toDoc));
});

export default app;
