import type { VercelRequest, VercelResponse } from "@vercel/node";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { badRequest, methodNotAllowed, withApi } from "../_lib/http.ts";
import { toDoc } from "../_lib/serialize.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "POST") return methodNotAllowed(res, ["POST"]);
  requireIdentity(req);
  const body = req.body ?? {};
  if (!body.name || !body.category || !body.followers) {
    throw badRequest("name, category, and followers are required");
  }

  const [row] = await db
    .insert(schema.influencers)
    .values({
      name: body.name,
      email: body.email,
      phone: body.phone,
      instagram: body.instagram,
      youtube: body.youtube,
      category: body.category,
      language: body.language,
      state: body.state,
      city: body.city,
      followers: body.followers,
      followersCount: body.followersCount,
      engagementRate: body.engagementRate,
      costPerReel: body.costPerReel,
      costPerStory: body.costPerStory,
      costPerPost: body.costPerPost,
      profileImage: body.profileImage,
      bio: body.bio,
      showInMarketplace: body.showInMarketplace,
      showInCreatorCorner: body.showInCreatorCorner,
      niche: body.niche,
      platform: body.platform,
      gender: body.gender,
      creatorType: body.creatorType,
      availabilityStatus: body.availabilityStatus,
      status: "active",
    })
    .returning();
  res.status(201).json(toDoc(row));
});
