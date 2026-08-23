import type { VercelRequest, VercelResponse } from "@vercel/node";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { methodNotAllowed, queryString, withApi } from "../_lib/http.ts";
import { toDoc } from "../_lib/serialize.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "GET") return methodNotAllowed(res, ["GET"]);
  requireIdentity(req);

  let results = await db.select().from(schema.influencers);

  const status = queryString(req, "status");
  const category = queryString(req, "category");
  const language = queryString(req, "language");
  const state = queryString(req, "state");
  const platform = queryString(req, "platform");
  const gender = queryString(req, "gender");
  const creatorType = queryString(req, "creatorType");

  if (status && status !== "all") results = results.filter((i) => i.status === status);
  if (category && category !== "all") results = results.filter((i) => i.category === category);
  if (language && language !== "all") results = results.filter((i) => i.language === language);
  if (state && state !== "all") results = results.filter((i) => i.state === state);
  if (platform && platform !== "all") results = results.filter((i) => i.platform === platform);
  if (gender && gender !== "all") results = results.filter((i) => i.gender === gender);
  if (creatorType && creatorType !== "all") results = results.filter((i) => i.creatorType === creatorType);

  res.status(200).json(results.map(toDoc));
});
