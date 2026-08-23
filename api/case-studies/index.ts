import type { VercelRequest, VercelResponse } from "@vercel/node";
import { asc, desc, eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { badRequest, methodNotAllowed, queryBoolean, withApi } from "../_lib/http.ts";
import { readPaginationParams, toPageResult } from "../_lib/pagination.ts";
import { toDoc } from "../_lib/serialize.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method === "GET") {
    const featured = queryBoolean(req, "featured");
    const paginated = req.query.cursor !== undefined || req.query.numItems !== undefined;

    if (paginated) {
      const { offset, limit } = readPaginationParams(req);
      const rows = await db
        .select()
        .from(schema.caseStudies)
        .orderBy(desc(schema.caseStudies.createdAt))
        .limit(limit + 1)
        .offset(offset);
      const result = toPageResult(rows, offset, limit);
      res.status(200).json({ ...result, page: result.page.map(toDoc) });
      return;
    }

    const rows =
      featured !== undefined
        ? await db.select().from(schema.caseStudies).where(eq(schema.caseStudies.featured, featured)).orderBy(asc(schema.caseStudies.createdAt))
        : await db.select().from(schema.caseStudies).orderBy(desc(schema.caseStudies.createdAt));
    res.status(200).json(rows.map(toDoc));
    return;
  }

  if (req.method === "POST") {
    requireIdentity(req);
    const body = req.body ?? {};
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
    res.status(201).json(toDoc(row));
    return;
  }

  methodNotAllowed(res, ["GET", "POST"]);
});
