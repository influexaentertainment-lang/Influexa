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
    const b = req.body ?? {};
    const fields = [
      "name", "email", "phone", "instagram", "youtube", "category", "language",
      "state", "city", "followers", "followersCount", "engagementRate",
      "costPerReel", "costPerStory", "costPerPost", "profileImage", "bio",
      "status", "showInMarketplace", "showInCreatorCorner", "niche", "platform",
      "gender", "creatorType", "availabilityStatus",
    ] as const;
    const patch: Record<string, unknown> = {};
    for (const field of fields) {
      if (b[field] !== undefined) patch[field] = b[field];
    }

    const [row] = await db.update(schema.influencers).set(patch).where(eq(schema.influencers.id, id)).returning();
    if (!row) throw notFound("Influencer not found");
    res.status(200).json(toDoc(row));
    return;
  }

  if (req.method === "DELETE") {
    requireIdentity(req);
    if (!id) throw badRequest("id is required");
    await db.delete(schema.influencers).where(eq(schema.influencers.id, id));
    res.status(204).end();
    return;
  }

  methodNotAllowed(res, ["PATCH", "DELETE"]);
});
