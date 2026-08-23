import type { VercelRequest, VercelResponse } from "@vercel/node";
import { db, schema } from "../_lib/db.ts";
import { methodNotAllowed, withApi } from "../_lib/http.ts";

// Public, matching the original Convex query (no auth check).
export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "GET") return methodNotAllowed(res, ["GET"]);

  const all = await db.select().from(schema.leads);
  const byStatus: Record<string, number> = {};
  for (const lead of all) byStatus[lead.status] = (byStatus[lead.status] ?? 0) + 1;
  res.status(200).json({ total: all.length, byStatus });
});
