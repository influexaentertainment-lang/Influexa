import type { VercelRequest, VercelResponse } from "@vercel/node";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { badRequest, methodNotAllowed, withApi } from "../_lib/http.ts";
import { toDoc } from "../_lib/serialize.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method === "GET") {
    const rows = await db.select().from(schema.testimonials);
    res.status(200).json(rows.map(toDoc));
    return;
  }

  if (req.method === "POST") {
    requireIdentity(req);
    const body = req.body ?? {};
    if (!body.clientName || !body.review) throw badRequest("clientName and review are required");

    const [row] = await db
      .insert(schema.testimonials)
      .values({
        clientName: body.clientName,
        company: body.company,
        designation: body.designation,
        photo: body.photo,
        review: body.review,
        rating: body.rating,
        featured: body.featured ?? true,
      })
      .returning();
    res.status(201).json(toDoc(row));
    return;
  }

  methodNotAllowed(res, ["GET", "POST"]);
});
