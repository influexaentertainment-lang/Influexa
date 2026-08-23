import type { VercelRequest, VercelResponse } from "@vercel/node";
import { db, schema } from "../_lib/db.ts";
import { badRequest, methodNotAllowed, withApi } from "../_lib/http.ts";
import { notifyInfluencerApplication } from "../_lib/notify.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "POST") return methodNotAllowed(res, ["POST"]);

  const body = req.body ?? {};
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
  res.status(201).json({ ok: true });
});
