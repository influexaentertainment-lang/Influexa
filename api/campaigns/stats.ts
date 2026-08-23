import type { VercelRequest, VercelResponse } from "@vercel/node";
import { db, schema } from "../_lib/db.ts";
import { methodNotAllowed, withApi } from "../_lib/http.ts";

// Public, matching the original Convex query (no auth check).
export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "GET") return methodNotAllowed(res, ["GET"]);

  const all = await db.select().from(schema.campaigns);
  res.status(200).json({
    total: all.length,
    active: all.filter((c) => c.status === "active").length,
    completed: all.filter((c) => c.status === "completed").length,
    planning: all.filter((c) => c.status === "planning").length,
  });
});
