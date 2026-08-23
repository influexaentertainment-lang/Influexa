import type { VercelRequest, VercelResponse } from "@vercel/node";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { methodNotAllowed, withApi } from "../_lib/http.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "GET") return methodNotAllowed(res, ["GET"]);
  requireIdentity(req);

  const events = await db.select().from(schema.popupEvents);
  res.status(200).json({
    views: events.filter((e) => e.eventType === "view").length,
    submits: events.filter((e) => e.eventType === "submit").length,
    whatsapps: events.filter((e) => e.eventType === "whatsapp").length,
    closes: events.filter((e) => e.eventType === "close").length,
    total: events.length,
  });
});
