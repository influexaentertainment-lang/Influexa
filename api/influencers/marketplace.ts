import type { VercelRequest, VercelResponse } from "@vercel/node";
import { and, eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { methodNotAllowed, queryString, withApi } from "../_lib/http.ts";

// Public — returns only safe public fields, no email/phone/pricing.
export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "GET") return methodNotAllowed(res, ["GET"]);

  let results = await db
    .select()
    .from(schema.influencers)
    .where(and(eq(schema.influencers.status, "active"), eq(schema.influencers.showInMarketplace, true)));

  const category = queryString(req, "category");
  const state = queryString(req, "state");
  const platform = queryString(req, "platform");
  const language = queryString(req, "language");
  const creatorType = queryString(req, "creatorType");

  if (category && category !== "all") results = results.filter((i) => i.category === category);
  if (state && state !== "all") results = results.filter((i) => i.state === state);
  if (platform && platform !== "all") results = results.filter((i) => i.platform === platform);
  if (language && language !== "all") results = results.filter((i) => i.language === language);
  if (creatorType && creatorType !== "all") results = results.filter((i) => i.creatorType === creatorType);

  res.status(200).json(
    results.map((inf) => ({
      _id: inf.id,
      _creationTime: inf.createdAt.getTime(),
      name: inf.name,
      category: inf.category,
      language: inf.language,
      state: inf.state,
      city: inf.city,
      followers: inf.followers,
      followersCount: inf.followersCount,
      engagementRate: inf.engagementRate,
      engagement: inf.engagement,
      profileImage: inf.profileImage,
      bio: inf.bio,
      platform: inf.platform,
      creatorType: inf.creatorType,
      instagram: inf.instagram,
      youtube: inf.youtube,
      showInMarketplace: inf.showInMarketplace,
    })),
  );
});
