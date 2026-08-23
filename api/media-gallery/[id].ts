import type { VercelRequest, VercelResponse } from "@vercel/node";
import { eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { badRequest, methodNotAllowed, notFound, withApi } from "../_lib/http.ts";
import { toDoc } from "../_lib/serialize.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  const id = req.query.id as string;

  if (req.method === "PATCH") {
    requireIdentity(req);
    const { title, mediaType, url, thumbnailUrl, campaign, active } = req.body ?? {};
    const [row] = await db
      .update(schema.mediaGallery)
      .set({
        ...(title !== undefined && { title }),
        ...(mediaType !== undefined && { mediaType }),
        ...(url !== undefined && { url }),
        ...(thumbnailUrl !== undefined && { thumbnailUrl }),
        ...(campaign !== undefined && { campaign }),
        ...(active !== undefined && { active }),
      })
      .where(eq(schema.mediaGallery.id, id))
      .returning();
    if (!row) throw notFound("Media item not found");
    res.status(200).json(toDoc(row));
    return;
  }

  if (req.method === "DELETE") {
    requireIdentity(req);
    if (!id) throw badRequest("id is required");
    await db.delete(schema.mediaGallery).where(eq(schema.mediaGallery.id, id));
    res.status(204).end();
    return;
  }

  methodNotAllowed(res, ["PATCH", "DELETE"]);
});
