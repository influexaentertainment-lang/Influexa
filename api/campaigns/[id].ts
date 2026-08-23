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
    res.status(200).json(toDoc(row));
    return;
  }

  if (req.method === "DELETE") {
    requireIdentity(req);
    if (!id) throw badRequest("id is required");
    await db.delete(schema.campaigns).where(eq(schema.campaigns.id, id));
    res.status(204).end();
    return;
  }

  methodNotAllowed(res, ["PATCH", "DELETE"]);
});
