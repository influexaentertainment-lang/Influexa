import { Hono } from "hono";
import { eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.js";
import { requireIdentity } from "../_lib/auth.js";
import { badRequest, notFound } from "../_lib/http.js";
import { toDoc } from "../_lib/serialize.js";

const app = new Hono();

app.get("/all", async (c) => {
  requireIdentity(c);
  const rows = await db.select().from(schema.teamMembers);
  return c.json(rows.map(toDoc));
});

app.post("/", async (c) => {
  requireIdentity(c);
  const body = await c.req.json();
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
  return c.json(toDoc(row), 201);
});

app.patch("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  const { name, designation, photo, bio, linkedin, displayOrder, active } = await c.req.json();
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
  return c.json(toDoc(row));
});

app.delete("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  await db.delete(schema.teamMembers).where(eq(schema.teamMembers.id, id));
  return c.body(null, 204);
});

export default app;
