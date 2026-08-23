import { Hono } from "hono";
import { db, schema } from "../_lib/db";
import { badRequest } from "../_lib/http";
import { notifyInfluencerApplication } from "../_lib/notify";

const app = new Hono();

app.post("/influencer-application", async (c) => {
  const body = await c.req.json();
  if (!body.name || !body.email) throw badRequest("name and email are required");

  await db.insert(schema.influencerApplications).values({
    name: body.name,
    email: body.email,
    phone: body.phone,
    instagram: body.instagram,
    youtube: body.youtube,
    niche: body.niche,
    followers: body.followers,
    message: body.message,
    status: "pending",
  });

  await notifyInfluencerApplication(body);
  return c.json({ ok: true }, 201);
});

export default app;
