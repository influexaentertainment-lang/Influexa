import { Hono } from "hono";
import { eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.js";
import { requireIdentity } from "../_lib/auth.js";
import { badRequest, notFound } from "../_lib/http.js";
import { toDoc } from "../_lib/serialize.js";

const app = new Hono();

app.get("/", async (c) => {
  const rows = await db.select().from(schema.testimonials);
  return c.json(rows.map(toDoc));
});

app.post("/", async (c) => {
  requireIdentity(c);
  const body = await c.req.json();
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
  return c.json(toDoc(row), 201);
});

app.patch("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  const { clientName, company, designation, photo, review, rating, featured } = await c.req.json();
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
  return c.json(toDoc(row));
});

app.delete("/:id", async (c) => {
  requireIdentity(c);
  const id = c.req.param("id");
  await db.delete(schema.testimonials).where(eq(schema.testimonials.id, id));
  return c.body(null, 204);
});

export default app;
