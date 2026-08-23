import type { VercelRequest, VercelResponse } from "@vercel/node";
import { eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { forbidden, methodNotAllowed, withApi } from "../_lib/http.ts";

// First-time setup: claims the super_admin role, but only if no super admin
// exists yet. Creates the user row on demand if this is its first request.
export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method !== "POST") return methodNotAllowed(res, ["POST"]);
  const identity = requireIdentity(req);

  let user = await db.query.users.findFirst({
    where: eq(schema.users.tokenIdentifier, identity.tokenIdentifier),
  });
  if (!user) {
    [user] = await db
      .insert(schema.users)
      .values({ tokenIdentifier: identity.tokenIdentifier, name: identity.name, email: identity.email, role: "user" })
      .returning();
  }

  const allUsers = await db.select().from(schema.users);
  const hasSuperAdmin = allUsers.some((u) => u.role === "super_admin" || u.isAdmin === true);
  if (hasSuperAdmin) throw forbidden("Super admin already exists");

  await db.update(schema.users).set({ role: "super_admin" }).where(eq(schema.users.id, user.id));
  res.status(200).json({ id: user.id });
});
