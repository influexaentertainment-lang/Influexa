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
    const { name, designation, photo, bio, linkedin, displayOrder, active } = req.body ?? {};
    const [row] = await db
      .update(schema.teamMembers)
      .set({
        ...(name !== undefined && { name }),
        ...(designation !== undefined && { designation }),
        ...(photo !== undefined && { photo }),
        ...(bio !== undefined && { bio }),
        ...(linkedin !== undefined && { linkedin }),
        ...(displayOrder !== undefined && { displayOrder }),
        ...(active !== undefined && { active }),
      })
      .where(eq(schema.teamMembers.id, id))
      .returning();
    if (!row) throw notFound("Team member not found");
    res.status(200).json(toDoc(row));
    return;
  }

  if (req.method === "DELETE") {
    requireIdentity(req);
    if (!id) throw badRequest("id is required");
    await db.delete(schema.teamMembers).where(eq(schema.teamMembers.id, id));
    res.status(204).end();
    return;
  }

  methodNotAllowed(res, ["PATCH", "DELETE"]);
});
