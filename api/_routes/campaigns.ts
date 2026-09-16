import { Hono } from "hono";
import { and, desc, eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.js";
import { requireIdentity } from "../_lib/auth.js";
import { badRequest, notFound, queryBoolean, queryString } from "../_lib/http.js";
import { readPaginationParams, toPageResult } from "../_lib/pagination.js";
import { toDoc } from "../_lib/serialize.js";

const STATUSES = ["planning", "active", "completed", "paused"] as const;
type Status = (typeof STATUSES)[number];

const app = new Hono();

app.get("/stats", async (c) => {
  const all = await db.select().from(schema.campaigns);
  return c.json({
    total: all.length,
    active: all.filter((x) => x.status === "active").length,
    completed: all.filter((x) => x.status === "completed").length,
    planning: all.filter((x) => x.status === "planning").length,
  });
});

app.get("/", async (c) => {
  const status = queryString(c, "status");
  const featured = queryBoolean(c, "featured");
  const paginated = c.req.query("cursor") !== undefined || c.req.query("numItems") !== undefined;

  const conditions = [];
  if (featured !== undefined) conditions.push(eq(schema.campaigns.featured, featured));
  else if (status && status !== "all") conditions.push(eq(schema.campaigns.status, status as Status));
  const where = conditions.length ? and(...conditions) : undefined;

  if (paginated) {
    const { offset, limit } = readPaginationParams(c);
    const rows = await db
      .select()
      .from(schema.campaigns)
      .where(where)
      .orderBy(desc(schema.campaigns.createdAt))
      .limit(limit + 1)
      .offset(offset);
    const result = toPageResult(rows, offset, limit);
    return c.json({ ...result, page: result.page.map(toDoc) });
  }

  const rows = await db.select().from(schema.campaigns).where(where);
  return c.json(rows.map(toDoc));
});

app.post("/", async (c) => {
  requireIdentity(c);
  const body = await c.req.json();
  if (!body.title || !body.brand || !body.status) throw badRequest("title, brand, and status are required");
  if (!STATUSES.includes(body.status)) throw badRequest("invalid status");

  const [row] = await db
    .insert(schema.campaigns)
    .values({
      title: body.title,
      brand: body.brand,
      industry: body.industry,
      campaignType: body.campaignType,
      budget: body.budget,
      reach: body.reach,
      views: body.views,
      engagementRate: body.engagementRate,
      roi: body.roi,
      imageUrl: body.imageUrl,
      videoUrl: body.videoUrl,
      description: body.description,
      status: body.status,
      featured: body.featured,
    })
    .returning();
  return c.json(toDoc(row), 201);
});

app.patch("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  const body = await c.req.json();
  const {
    title, brand, industry, campaignType, budget, reach, views,
    engagementRate, roi, imageUrl, videoUrl, description, status, featured,
  } = body;
  const [row] = await db
    .update(schema.campaigns)
    .set({
      ...(title !== undefined && { title }),
      ...(brand !== undefined && { brand }),
      ...(industry !== undefined && { industry }),
      ...(campaignType !== undefined && { campaignType }),
      ...(budget !== undefined && { budget }),
      ...(reach !== undefined && { reach }),
      ...(views !== undefined && { views }),
      ...(engagementRate !== undefined && { engagementRate }),
      ...(roi !== undefined && { roi }),
      ...(imageUrl !== undefined && { imageUrl }),
      ...(videoUrl !== undefined && { videoUrl }),
      ...(description !== undefined && { description }),
      ...(status !== undefined && { status }),
      ...(featured !== undefined && { featured }),
    })
    .where(eq(schema.campaigns.id, id))
    .returning();
  if (!row) throw notFound("Campaign not found");
  return c.json(toDoc(row));
});

app.delete("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  await db.delete(schema.campaigns).where(eq(schema.campaigns.id, id));
  return c.body(null, 204);
});

export default app;
