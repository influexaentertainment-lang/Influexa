import type { VercelRequest, VercelResponse } from "@vercel/node";
import { eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { getIdentity } from "../_lib/auth.ts";
import { methodNotAllowed, withApi } from "../_lib/http.ts";
import { toDoc } from "../_lib/serialize.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "GET") return methodNotAllowed(res, ["GET"]);

  const identity = getIdentity(req);
  if (!identity) {
    res.status(200).json(null);
    return;
  }

  const user = await db.query.users.findFirst({
    where: eq(schema.users.tokenIdentifier, identity.tokenIdentifier),
  });
  res.status(200).json(user ? toDoc(user) : null);
});
