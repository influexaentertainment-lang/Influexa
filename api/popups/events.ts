import type { VercelRequest, VercelResponse } from "@vercel/node";
import { db, schema } from "../_lib/db.ts";
import { badRequest, methodNotAllowed, withApi } from "../_lib/http.ts";

const EVENT_TYPES = ["view", "submit", "whatsapp", "close"] as const;

// Public — anonymous popup analytics event.
export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "POST") return methodNotAllowed(res, ["POST"]);

  const { eventType, source } = req.body ?? {};
  if (!EVENT_TYPES.includes(eventType)) throw badRequest("invalid eventType");

  await db.insert(schema.popupEvents).values({ eventType, source });
  res.status(201).json({ ok: true });
});
