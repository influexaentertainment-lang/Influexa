import type { VercelRequest, VercelResponse } from "@vercel/node";
import { eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { badRequest, methodNotAllowed, withApi } from "../_lib/http.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method === "GET") {
    const rows = await db.select().from(schema.siteSettings);
    const map: Record<string, string> = {};
    for (const s of rows) map[s.key] = s.value;
    res.status(200).json(map);
    return;
  }

  if (req.method === "PUT") {
    requireIdentity(req);
    const settings = req.body?.settings;
    if (!Array.isArray(settings)) throw badRequest("settings must be an array of { key, value }");

    for (const { key, value } of settings) {
      const [existing] = await db.select().from(schema.siteSettings).where(eq(schema.siteSettings.key, key)).limit(1);
      if (existing) {
        await db.update(schema.siteSettings).set({ value }).where(eq(schema.siteSettings.id, existing.id));
      } else {
        await db.insert(schema.siteSettings).values({ key, value });
      }
    }
    res.status(200).json({ ok: true });
    return;
  }

  methodNotAllowed(res, ["GET", "PUT"]);
});
