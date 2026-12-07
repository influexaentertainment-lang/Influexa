import { Hono } from "hono";
import { eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.js";
import { getIdentity } from "../_lib/auth.js";
import { toDoc } from "../_lib/serialize.js";

const app = new Hono();

app.get("/me", async (c) => {
  const identity = getIdentity(c);
  if (!identity) return c.json(null);

  const user = await db.query.users.findFirst({
    where: eq(schema.users.id, identity.userId),
  });
  if (!user) return c.json(null);
  // Never send the password hash to the client.
  const { passwordHash: _omit, ...safe } = user;
  return c.json(toDoc(safe));
});

app.get("/is-super-admin", async (c) => {
  const identity = getIdentity(c);
  if (!identity) return c.json(false);

  const user = await db.query.users.findFirst({
    where: eq(schema.users.id, identity.userId),
  });
  return c.json(user?.role === "super_admin" || user?.isAdmin === true);
});

export default app;
