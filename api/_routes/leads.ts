import { Hono } from "hono";
import { desc, eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.js";
import { requireIdentity } from "../_lib/auth.js";
import { badRequest, notFound } from "../_lib/http.js";
import { readPaginationParams, toPageResult } from "../_lib/pagination.js";
import { toDoc } from "../_lib/serialize.js";
import { notifyNewLead } from "../_lib/notify.js";

const app = new Hono();

app.get("/stats", async (c) => {
  requireIdentity(c);
  const all = await db.select().from(schema.leads);
  const byStatus: Record<string, number> = {};
  for (const lead of all) byStatus[lead.status] = (byStatus[lead.status] ?? 0) + 1;
  return c.json({ total: all.length, byStatus });
});

app.get("/", async (c) => {
  requireIdentity(c);
  const { offset, limit } = readPaginationParams(c);
  const rows = await db
    .select()
    .from(schema.leads)
    .orderBy(desc(schema.leads.createdAt))
    .limit(limit + 1)
    .offset(offset);
  const result = toPageResult(rows, offset, limit);
  return c.json({ ...result, page: result.page.map(toDoc) });
});

app.post("/", async (c) => {
  const body = await c.req.json();
  if (!body.companyName || !body.contactPerson || !body.email) {
    throw badRequest("companyName, contactPerson, and email are required");
  }

  const [row] = await db
    .insert(schema.leads)
    .values({
      companyName: body.companyName,
      contactPerson: body.contactPerson,
      email: body.email,
      phone: body.phone,
      budget: body.budget,
      requirement: body.requirement,
      campaignObjective: body.campaignObjective,
      status: "new",
      source: body.source ?? "website",
    })
    .returning();

  await notifyNewLead({
    companyName: row.companyName,
    contactPerson: row.contactPerson,
    email: row.email,
    phone: row.phone,
    budget: row.budget,
    requirement: row.requirement,
  });

  return c.json({ id: row.id }, 201);
});

app.patch("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  const { status, notes } = await c.req.json();
  if (!status) throw badRequest("status is required");
  const [row] = await db
    .update(schema.leads)
    .set({ status, ...(notes !== undefined && { notes }) })
    .where(eq(schema.leads.id, id))
    .returning();
  if (!row) throw notFound("Lead not found");
  return c.json(toDoc(row));
});

app.delete("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  await db.delete(schema.leads).where(eq(schema.leads.id, id));
  return c.body(null, 204);
});

export default app;
