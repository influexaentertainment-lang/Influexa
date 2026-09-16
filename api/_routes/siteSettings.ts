import { Hono } from "hono";
import { eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.js";
import { requireIdentity } from "../_lib/auth.js";
import { badRequest } from "../_lib/http.js";

const app = new Hono();

app.get("/", async (c) => {
  const rows = await db.select().from(schema.siteSettings);
  const map: Record<string, string> = {};
  for (const s of rows) map[s.key] = s.value;
  return c.json(map);
});

app.put("/", async (c) => {
  requireIdentity(c);
  const body = await c.req.json();
  const settings = body?.settings;
  if (!Array.isArray(settings)) throw badRequest("settings must be an array of { key, value }");

  for (const { key, value } of settings) {
    const [existing] = await db.select().from(schema.siteSettings).where(eq(schema.siteSettings.key, key)).limit(1);
    if (existing) {
      await db.update(schema.siteSettings).set({ value }).where(eq(schema.siteSettings.id, existing.id));
    } else {
      await db.insert(schema.siteSettings).values({ key, value });
    }
  }
  return c.json({ ok: true });
});

export default app;
