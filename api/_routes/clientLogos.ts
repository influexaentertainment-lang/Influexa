import { Hono } from "hono";
import { asc, eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.js";
import { requireIdentity } from "../_lib/auth.js";
import { badRequest, notFound } from "../_lib/http.js";
import { toDoc } from "../_lib/serialize.js";

const app = new Hono();

app.get("/all", async (c) => {
  requireIdentity(c);
  const rows = await db.select().from(schema.clientLogos);
  return c.json(rows.map(toDoc));
});

app.get("/", async (c) => {
  const rows = await db.select().from(schema.clientLogos).orderBy(asc(schema.clientLogos.displayOrder));
  return c.json(rows.filter((l) => l.active !== false).map(toDoc));
});

app.post("/", async (c) => {
  requireIdentity(c);
  const body = await c.req.json();
  if (!body.brandName) throw badRequest("brandName is required");
  const [row] = await db
    .insert(schema.clientLogos)
    .values({
      brandName: body.brandName,
      logoUrl: body.logoUrl,
      websiteUrl: body.websiteUrl,
      displayOrder: body.displayOrder,
      active: body.active ?? true,
    })
    .returning();
  return c.json(toDoc(row), 201);
});

app.patch("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  const { brandName, logoUrl, websiteUrl, displayOrder, active } = await c.req.json();
  const [row] = await db
    .update(schema.clientLogos)
    .set({
      ...(brandName !== undefined && { brandName }),
      ...(logoUrl !== undefined && { logoUrl }),
      ...(websiteUrl !== undefined && { websiteUrl }),
      ...(displayOrder !== undefined && { displayOrder }),
      ...(active !== undefined && { active }),
    })
    .where(eq(schema.clientLogos.id, id))
    .returning();
  if (!row) throw notFound("Client logo not found");
  return c.json(toDoc(row));
});

app.delete("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  await db.delete(schema.clientLogos).where(eq(schema.clientLogos.id, id));
  return c.body(null, 204);
});

export default app;
