import type { VercelRequest, VercelResponse } from "@vercel/node";
import { and, eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { methodNotAllowed, queryString, withApi } from "../_lib/http.ts";

// Public — returns creators marked for the Creator Corner showcase.
export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "GET") return methodNotAllowed(res, ["GET"]);

  const niche = queryString(req, "niche");
  let results = await db
    .select()
    .from(schema.influencers)
    .where(and(eq(schema.influencers.status, "active"), eq(schema.influencers.showInCreatorCorner, true)));

  if (niche && niche !== "all") results = results.filter((i) => i.niche === niche);

  res.status(200).json(
    results.map((inf) => ({
      _id: inf.id,
      name: inf.name,
      category: inf.category,
      niche: inf.niche,
      profileImage: inf.profileImage,
      followers: inf.followers,
      engagementRate: inf.engagementRate,
      platform: inf.platform,
      instagram: inf.instagram,
      youtube: inf.youtube,
      city: inf.city,
      state: inf.state,
      bio: inf.bio,
      creatorType: inf.creatorType,
    })),
  );
});
