import type { VercelRequest, VercelResponse } from "@vercel/node";
import { desc } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { methodNotAllowed, withApi } from "../_lib/http.ts";
import { readPaginationParams, toPageResult } from "../_lib/pagination.ts";
import { toDoc } from "../_lib/serialize.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "GET") return methodNotAllowed(res, ["GET"]);
  requireIdentity(req);

  const { offset, limit } = readPaginationParams(req);
  const rows = await db
    .select()
    .from(schema.mediaGallery)
    .orderBy(desc(schema.mediaGallery.createdAt))
    .limit(limit + 1)
    .offset(offset);
  const result = toPageResult(rows, offset, limit);
  res.status(200).json({ ...result, page: result.page.map(toDoc) });
});
