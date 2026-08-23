import type { VercelRequest, VercelResponse } from "@vercel/node";
import { eq } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { methodNotAllowed, withApi } from "../_lib/http.ts";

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

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method === "GET") {
    const [settings] = await db.select().from(schema.popupSettings).limit(1);
    res.status(200).json(settings ?? DEFAULT_SETTINGS);
    return;
  }

  if (req.method === "PUT") {
    requireIdentity(req);
    const body = req.body ?? {};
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
    res.status(200).json({ ok: true });
    return;
  }

  methodNotAllowed(res, ["GET", "PUT"]);
});
