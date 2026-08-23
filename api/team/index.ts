import type { VercelRequest, VercelResponse } from "@vercel/node";
import { asc } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { methodNotAllowed, withApi } from "../_lib/http.ts";
import { toDoc } from "../_lib/serialize.ts";

// Public team listing, shown on the marketing site.
export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "GET") return methodNotAllowed(res, ["GET"]);
  const rows = await db.select().from(schema.teamMembers).orderBy(asc(schema.teamMembers.displayOrder));
  res.status(200).json(rows.filter((m) => m.active !== false).map(toDoc));
});
