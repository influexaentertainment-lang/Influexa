import type { VercelRequest, VercelResponse } from "@vercel/node";
import { db, schema } from "../_lib/db.ts";
import { getIdentity } from "../_lib/auth.ts";
import { methodNotAllowed, withApi } from "../_lib/http.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "GET") return methodNotAllowed(res, ["GET"]);

  if (!getIdentity(req)) {
    res.status(200).json({ total: 0, active: 0, inactive: 0, inNetwork: 0 });
    return;
  }

  const all = await db.select().from(schema.influencers);
  res.status(200).json({
    total: all.length,
    active: all.filter((i) => i.status === "active").length,
    inactive: all.filter((i) => i.status !== "active").length,
    inNetwork: all.filter((i) => i.showInMarketplace === true).length,
  });
});
