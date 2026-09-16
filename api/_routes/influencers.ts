import { Hono } from "hono";
import { and, eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.js";
import { getIdentity, requireIdentity } from "../_lib/auth.js";
import { badRequest, notFound, queryString } from "../_lib/http.js";
import { toDoc } from "../_lib/serialize.js";

const app = new Hono();

app.get("/stats", async (c) => {
  if (!getIdentity(c)) {
    return c.json({ total: 0, active: 0, inactive: 0, inNetwork: 0 });
  }
  const all = await db.select().from(schema.influencers);
  return c.json({
    total: all.length,
    active: all.filter((i) => i.status === "active").length,
    inactive: all.filter((i) => i.status !== "active").length,
    inNetwork: all.filter((i) => i.showInMarketplace === true).length,
  });
});

app.get("/all", async (c) => {
  requireIdentity(c);
  let results = await db.select().from(schema.influencers);

  const status = queryString(c, "status");
  const category = queryString(c, "category");
  const language = queryString(c, "language");
  const state = queryString(c, "state");
  const platform = queryString(c, "platform");
  const gender = queryString(c, "gender");
  const creatorType = queryString(c, "creatorType");

  if (status && status !== "all") results = results.filter((i) => i.status === status);
  if (category && category !== "all") results = results.filter((i) => i.category === category);
  if (language && language !== "all") results = results.filter((i) => i.language === language);
  if (state && state !== "all") results = results.filter((i) => i.state === state);
  if (platform && platform !== "all") results = results.filter((i) => i.platform === platform);
  if (gender && gender !== "all") results = results.filter((i) => i.gender === gender);
  if (creatorType && creatorType !== "all") results = results.filter((i) => i.creatorType === creatorType);

  return c.json(results.map(toDoc));
});

app.get("/creator-corner", async (c) => {
  const niche = queryString(c, "niche");
  let results = await db
    .select()
    .from(schema.influencers)
    .where(and(eq(schema.influencers.status, "active"), eq(schema.influencers.showInCreatorCorner, true)));

  if (niche && niche !== "all") results = results.filter((i) => i.niche === niche);

  return c.json(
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

app.get("/marketplace", async (c) => {
  let results = await db
    .select()
    .from(schema.influencers)
    .where(and(eq(schema.influencers.status, "active"), eq(schema.influencers.showInMarketplace, true)));

  const category = queryString(c, "category");
  const state = queryString(c, "state");
  const platform = queryString(c, "platform");
  const language = queryString(c, "language");
  const creatorType = queryString(c, "creatorType");

  if (category && category !== "all") results = results.filter((i) => i.category === category);
  if (state && state !== "all") results = results.filter((i) => i.state === state);
  if (platform && platform !== "all") results = results.filter((i) => i.platform === platform);
  if (language && language !== "all") results = results.filter((i) => i.language === language);
  if (creatorType && creatorType !== "all") results = results.filter((i) => i.creatorType === creatorType);

  return c.json(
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

app.post("/", async (c) => {
  requireIdentity(c);
  const body = await c.req.json();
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
  return c.json(toDoc(row), 201);
});

app.patch("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  const b = await c.req.json();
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
  return c.json(toDoc(row));
});

app.delete("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  await db.delete(schema.influencers).where(eq(schema.influencers.id, id));
  return c.body(null, 204);
});

export default app;
