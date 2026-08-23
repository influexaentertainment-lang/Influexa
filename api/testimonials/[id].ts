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
    const { clientName, company, designation, photo, review, rating, featured } = req.body ?? {};
    const [row] = await db
      .update(schema.testimonials)
      .set({
        ...(clientName !== undefined && { clientName }),
        ...(company !== undefined && { company }),
        ...(designation !== undefined && { designation }),
        ...(photo !== undefined && { photo }),
        ...(review !== undefined && { review }),
        ...(rating !== undefined && { rating }),
        ...(featured !== undefined && { featured }),
      })
      .where(eq(schema.testimonials.id, id))
      .returning();
    if (!row) throw notFound("Testimonial not found");
    res.status(200).json(toDoc(row));
    return;
  }

  if (req.method === "DELETE") {
    requireIdentity(req);
    if (!id) throw badRequest("id is required");
    await db.delete(schema.testimonials).where(eq(schema.testimonials.id, id));
    res.status(204).end();
    return;
  }

  methodNotAllowed(res, ["PATCH", "DELETE"]);
});
