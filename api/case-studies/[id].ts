import type { VercelRequest, VercelResponse } from "@vercel/node";
import { eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { badRequest, methodNotAllowed, notFound, withApi } from "../_lib/http.ts";
import { toDoc } from "../_lib/serialize.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  const id = req.query.id as string;

  if (req.method === "PATCH") {
    requireIdentity(req);
    const body = req.body ?? {};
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
    res.status(200).json(toDoc(row));
    return;
  }

  if (req.method === "DELETE") {
    requireIdentity(req);
    if (!id) throw badRequest("id is required");
    await db.delete(schema.caseStudies).where(eq(schema.caseStudies.id, id));
    res.status(204).end();
    return;
  }

  methodNotAllowed(res, ["PATCH", "DELETE"]);
});
