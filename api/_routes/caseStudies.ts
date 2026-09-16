import { Hono } from "hono";
import { asc, desc, eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.js";
import { requireIdentity } from "../_lib/auth.js";
import { badRequest, notFound, queryBoolean } from "../_lib/http.js";
import { readPaginationParams, toPageResult } from "../_lib/pagination.js";
import { toDoc } from "../_lib/serialize.js";

const app = new Hono();

app.get("/", async (c) => {
  const featured = queryBoolean(c, "featured");
  const paginated = c.req.query("cursor") !== undefined || c.req.query("numItems") !== undefined;

  if (paginated) {
    const { offset, limit } = readPaginationParams(c);
    const rows = await db
      .select()
      .from(schema.caseStudies)
      .orderBy(desc(schema.caseStudies.createdAt))
      .limit(limit + 1)
      .offset(offset);
    const result = toPageResult(rows, offset, limit);
    return c.json({ ...result, page: result.page.map(toDoc) });
  }

  const rows =
    featured !== undefined
      ? await db.select().from(schema.caseStudies).where(eq(schema.caseStudies.featured, featured)).orderBy(asc(schema.caseStudies.createdAt))
      : await db.select().from(schema.caseStudies).orderBy(desc(schema.caseStudies.createdAt));
  return c.json(rows.map(toDoc));
});

app.post("/", async (c) => {
  requireIdentity(c);
  const body = await c.req.json();
  if (!body.title || !body.brand) throw badRequest("title and brand are required");

  const [row] = await db
    .insert(schema.caseStudies)
    .values({
      title: body.title,
      brand: body.brand,
      industry: body.industry,
      objective: body.objective,
      execution: body.execution,
      results: body.results,
      reach: body.reach,
      views: body.views,
      engagementRate: body.engagementRate,
      roi: body.roi,
      coverImage: body.coverImage,
      mediaGallery: body.mediaGallery,
      videoLink: body.videoLink,
      pdfLink: body.pdfLink,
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
    title, brand, industry, objective, execution, results, reach, views,
    engagementRate, roi, coverImage, mediaGallery, videoLink, pdfLink, featured,
  } = body;
  const [row] = await db
    .update(schema.caseStudies)
    .set({
      ...(title !== undefined && { title }),
      ...(brand !== undefined && { brand }),
      ...(industry !== undefined && { industry }),
      ...(objective !== undefined && { objective }),
      ...(execution !== undefined && { execution }),
      ...(results !== undefined && { results }),
      ...(reach !== undefined && { reach }),
      ...(views !== undefined && { views }),
      ...(engagementRate !== undefined && { engagementRate }),
      ...(roi !== undefined && { roi }),
      ...(coverImage !== undefined && { coverImage }),
      ...(mediaGallery !== undefined && { mediaGallery }),
      ...(videoLink !== undefined && { videoLink }),
      ...(pdfLink !== undefined && { pdfLink }),
      ...(featured !== undefined && { featured }),
    })
    .where(eq(schema.caseStudies.id, id))
    .returning();
  if (!row) throw notFound("Case study not found");
  return c.json(toDoc(row));
});

app.delete("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  await db.delete(schema.caseStudies).where(eq(schema.caseStudies.id, id));
  return c.body(null, 204);
});

export default app;
