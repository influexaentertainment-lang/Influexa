import type { VercelRequest, VercelResponse } from "@vercel/node";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { badRequest, methodNotAllowed, withApi } from "../_lib/http.ts";
import { toDoc } from "../_lib/serialize.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "POST") return methodNotAllowed(res, ["POST"]);
  requireIdentity(req);
  const body = req.body ?? {};
  if (!body.name || !body.designation) throw badRequest("name and designation are required");

  const [row] = await db
    .insert(schema.teamMembers)
    .values({
      name: body.name,
      designation: body.designation,
      photo: body.photo,
      bio: body.bio,
      linkedin: body.linkedin,
      displayOrder: body.displayOrder,
      active: body.active ?? true,
    })
    .returning();
  res.status(201).json(toDoc(row));
});
