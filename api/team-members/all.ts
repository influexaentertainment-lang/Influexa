import type { VercelRequest, VercelResponse } from "@vercel/node";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { methodNotAllowed, withApi } from "../_lib/http.ts";
import { toDoc } from "../_lib/serialize.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "GET") return methodNotAllowed(res, ["GET"]);
  requireIdentity(req);
  const rows = await db.select().from(schema.teamMembers);
  res.status(200).json(rows.map(toDoc));
});
