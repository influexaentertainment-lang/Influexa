import type { VercelRequest, VercelResponse } from "@vercel/node";
import { and, desc, eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { badRequest, methodNotAllowed, queryBoolean, queryString, withApi } from "../_lib/http.ts";
import { readPaginationParams, toPageResult } from "../_lib/pagination.ts";
import { toDoc } from "../_lib/serialize.ts";

const STATUSES = ["planning", "active", "completed", "paused"] as const;
type Status = (typeof STATUSES)[number];

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method === "GET") {
    const status = queryString(req, "status");
    const featured = queryBoolean(req, "featured");
    const paginated = req.query.cursor !== undefined || req.query.numItems !== undefined;

    const conditions = [];
    if (featured !== undefined) conditions.push(eq(schema.campaigns.featured, featured));
    else if (status && status !== "all") conditions.push(eq(schema.campaigns.status, status as Status));
    const where = conditions.length ? and(...conditions) : undefined;

    if (paginated) {
      const { offset, limit } = readPaginationParams(req);
      const rows = await db
        .select()
        .from(schema.campaigns)
        .where(where)
        .orderBy(desc(schema.campaigns.createdAt))
        .limit(limit + 1)
        .offset(offset);
      const result = toPageResult(rows, offset, limit);
      res.status(200).json({ ...result, page: result.page.map(toDoc) });
      return;
    }

    const rows = await db.select().from(schema.campaigns).where(where);
    res.status(200).json(rows.map(toDoc));
    return;
  }

  if (req.method === "POST") {
    requireIdentity(req);
    const body = req.body ?? {};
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
    res.status(201).json(toDoc(row));
    return;
  }

  methodNotAllowed(res, ["GET", "POST"]);
});
