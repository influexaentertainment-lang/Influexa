import { Hono } from "hono";
import { desc, eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.js";
import { requireIdentity } from "../_lib/auth.js";
import { badRequest, notFound } from "../_lib/http.js";
import { readPaginationParams, toPageResult } from "../_lib/pagination.js";
import { toDoc } from "../_lib/serialize.js";

const MEDIA_TYPES = ["image", "video", "reel"] as const;

const app = new Hono();

app.get("/all", async (c) => {
  requireIdentity(c);
  const { offset, limit } = readPaginationParams(c);
  const rows = await db
    .select()
    .from(schema.mediaGallery)
    .orderBy(desc(schema.mediaGallery.createdAt))
    .limit(limit + 1)
    .offset(offset);
  const result = toPageResult(rows, offset, limit);
  return c.json({ ...result, page: result.page.map(toDoc) });
});

app.get("/", async (c) => {
  const rows = await db.select().from(schema.mediaGallery).orderBy(desc(schema.mediaGallery.createdAt));
  return c.json(rows.filter((m) => m.active !== false).map(toDoc));
});

app.post("/", async (c) => {
  requireIdentity(c);
  const body = await c.req.json();
  if (!body.mediaType || !body.url) throw badRequest("mediaType and url are required");
  if (!MEDIA_TYPES.includes(body.mediaType)) throw badRequest("invalid mediaType");

  const [row] = await db
    .insert(schema.mediaGallery)
    .values({
      title: body.title,
      mediaType: body.mediaType,
      url: body.url,
      thumbnailUrl: body.thumbnailUrl,
      campaign: body.campaign,
      active: body.active ?? true,
    })
    .returning();
  return c.json(toDoc(row), 201);
});

app.patch("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  const { title, mediaType, url, thumbnailUrl, campaign, active } = await c.req.json();
  const [row] = await db
    .update(schema.mediaGallery)
    .set({
      ...(title !== undefined && { title }),
      ...(mediaType !== undefined && { mediaType }),
      ...(url !== undefined && { url }),
      ...(thumbnailUrl !== undefined && { thumbnailUrl }),
      ...(campaign !== undefined && { campaign }),
      ...(active !== undefined && { active }),
    })
    .where(eq(schema.mediaGallery.id, id))
    .returning();
  if (!row) throw notFound("Media item not found");
  return c.json(toDoc(row));
});

app.delete("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  await db.delete(schema.mediaGallery).where(eq(schema.mediaGallery.id, id));
  return c.body(null, 204);
});

export default app;
