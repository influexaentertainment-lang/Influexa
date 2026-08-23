import type { VercelRequest, VercelResponse } from "@vercel/node";
import { desc } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { badRequest, methodNotAllowed, withApi } from "../_lib/http.ts";
import { toDoc } from "../_lib/serialize.ts";

const MEDIA_TYPES = ["image", "video", "reel"] as const;

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method === "GET") {
    const rows = await db.select().from(schema.mediaGallery).orderBy(desc(schema.mediaGallery.createdAt));
    res.status(200).json(rows.filter((m) => m.active !== false).map(toDoc));
    return;
  }

  if (req.method === "POST") {
    requireIdentity(req);
    const body = req.body ?? {};
    if (!body.mediaType || !body.url) throw badRequest("mediaType and url are required");
    if (!MEDIA_TYPES.includes(body.mediaType)) throw badRequest("invalid mediaType");

    const [row] = await db
      .insert(schema.mediaGallery)
      .values({
        title: body.title,
        mediaType: body.mediaType,
        url: body.url,
        thumbnailUrl: body.thumbnailUrl,
        campaign: body.campaign,
        active: body.active ?? true,
      })
      .returning();
    res.status(201).json(toDoc(row));
    return;
  }

  methodNotAllowed(res, ["GET", "POST"]);
});
