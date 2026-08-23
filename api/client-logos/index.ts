import type { VercelRequest, VercelResponse } from "@vercel/node";
import { asc } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { badRequest, methodNotAllowed, withApi } from "../_lib/http.ts";
import { toDoc } from "../_lib/serialize.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method === "GET") {
    const rows = await db.select().from(schema.clientLogos).orderBy(asc(schema.clientLogos.displayOrder));
    res.status(200).json(rows.filter((l) => l.active !== false).map(toDoc));
    return;
  }

  if (req.method === "POST") {
    requireIdentity(req);
    const body = req.body ?? {};
    if (!body.brandName) throw badRequest("brandName is required");
    const [row] = await db
      .insert(schema.clientLogos)
      .values({
        brandName: body.brandName,
        logoUrl: body.logoUrl,
        websiteUrl: body.websiteUrl,
        displayOrder: body.displayOrder,
        active: body.active ?? true,
      })
      .returning();
    res.status(201).json(toDoc(row));
    return;
  }

  methodNotAllowed(res, ["GET", "POST"]);
});
