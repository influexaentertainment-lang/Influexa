import { Hono } from "hono";
import { eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.js";
import { getIdentity, requireIdentity } from "../_lib/auth.js";
import { forbidden } from "../_lib/http.js";
import { toDoc } from "../_lib/serialize.js";

const app = new Hono();

app.get("/me", async (c) => {
  const identity = getIdentity(c);
  if (!identity) return c.json(null);

  const user = await db.query.users.findFirst({
    where: eq(schema.users.tokenIdentifier, identity.tokenIdentifier),
  });
  return c.json(user ? toDoc(user) : null);
});

app.get("/is-super-admin", async (c) => {
  const identity = getIdentity(c);
  if (!identity) return c.json(false);

  const user = await db.query.users.findFirst({
    where: eq(schema.users.tokenIdentifier, identity.tokenIdentifier),
  });
  return c.json(user?.role === "super_admin" || user?.isAdmin === true);
});

// First-time setup: claims the super_admin role, but only if no super admin
// exists yet. Creates the user row on demand if this is its first request.
app.post("/claim-super-admin", async (c) => {
  const identity = requireIdentity(c);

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
  return c.json({ id: user.id });
});

export default app;
