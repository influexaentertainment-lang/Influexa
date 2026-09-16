import { Hono } from "hono";
import { eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.js";
import { requireIdentity } from "../_lib/auth.js";
import { badRequest } from "../_lib/http.js";

const DEFAULT_SETTINGS = {
  enabled: true,
  title: "🚀 Launch Your Next Viral Campaign",
  text: "Connect with 25,000+ verified influencers across India and scale your brand with data-driven influencer marketing campaigns.",
  cta1Label: "Get Free Strategy Call",
  cta2Label: "WhatsApp Us",
  cta2Url:
    "https://wa.me/919238141488?text=Hi%20Influexa%20Team%2C%0AI%20would%20like%20to%20discuss%20an%20influencer%20marketing%20campaign.",
  delaySeconds: 5,
  exitIntentEnabled: true,
  exitIntentTitle: "Wait! Before You Go",
  exitIntentText: "Get a FREE influencer marketing strategy consultation from our campaign experts.",
  exitIntentCta: "Book Free Consultation",
};

const EVENT_TYPES = ["view", "submit", "whatsapp", "close"] as const;

const app = new Hono();

app.get("/settings", async (c) => {
  const [settings] = await db.select().from(schema.popupSettings).limit(1);
  return c.json(settings ?? DEFAULT_SETTINGS);
});

app.put("/settings", async (c) => {
  requireIdentity(c);
  const body = await c.req.json();
  const [existing] = await db.select().from(schema.popupSettings).limit(1);
  const values = {
    enabled: body.enabled,
    title: body.title,
    text: body.text,
    cta1Label: body.cta1Label,
    cta2Label: body.cta2Label,
    cta2Url: body.cta2Url,
    delaySeconds: body.delaySeconds,
    exitIntentEnabled: body.exitIntentEnabled,
    exitIntentTitle: body.exitIntentTitle,
    exitIntentText: body.exitIntentText,
    exitIntentCta: body.exitIntentCta,
  };
  if (existing) {
    await db.update(schema.popupSettings).set(values).where(eq(schema.popupSettings.id, existing.id));
  } else {
    await db.insert(schema.popupSettings).values(values);
  }
  return c.json({ ok: true });
});

app.post("/events", async (c) => {
  const { eventType, source } = await c.req.json();
  if (!EVENT_TYPES.includes(eventType)) throw badRequest("invalid eventType");
  await db.insert(schema.popupEvents).values({ eventType, source });
  return c.json({ ok: true }, 201);
});

app.get("/analytics", async (c) => {
  requireIdentity(c);
  const events = await db.select().from(schema.popupEvents);
  return c.json({
    views: events.filter((e) => e.eventType === "view").length,
    submits: events.filter((e) => e.eventType === "submit").length,
    whatsapps: events.filter((e) => e.eventType === "whatsapp").length,
    closes: events.filter((e) => e.eventType === "close").length,
    total: events.length,
  });
});

export default app;
