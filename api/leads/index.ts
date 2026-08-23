import type { VercelRequest, VercelResponse } from "@vercel/node";
import { desc } from "drizzle-orm";
import { db, schema } from "../_lib/db.ts";
import { requireIdentity } from "../_lib/auth.ts";
import { badRequest, methodNotAllowed, withApi } from "../_lib/http.ts";
import { readPaginationParams, toPageResult } from "../_lib/pagination.ts";
import { toDoc } from "../_lib/serialize.ts";
import { notifyNewLead } from "../_lib/notify.ts";

export default withApi(async (req: VercelRequest, res: VercelResponse) => {
  if (req.method === "GET") {
    requireIdentity(req);
    const { offset, limit } = readPaginationParams(req);
    const rows = await db
      .select()
      .from(schema.leads)
      .orderBy(desc(schema.leads.createdAt))
      .limit(limit + 1)
      .offset(offset);
    const result = toPageResult(rows, offset, limit);
    res.status(200).json({ ...result, page: result.page.map(toDoc) });
    return;
  }

  if (req.method === "POST") {
    const body = req.body ?? {};
    if (!body.companyName || !body.contactPerson || !body.email) {
      throw badRequest("companyName, contactPerson, and email are required");
    }

    const [row] = await db
      .insert(schema.leads)
      .values({
        companyName: body.companyName,
        contactPerson: body.contactPerson,
        email: body.email,
        phone: body.phone,
        budget: body.budget,
        requirement: body.requirement,
        campaignObjective: body.campaignObjective,
        status: "new",
        source: body.source ?? "website",
      })
      .returning();

    await notifyNewLead({
      companyName: row.companyName,
      contactPerson: row.contactPerson,
      email: row.email,
      phone: row.phone,
      budget: row.budget,
      requirement: row.requirement,
    });

    res.status(201).json({ id: row.id });
    return;
  }

  methodNotAllowed(res, ["GET", "POST"]);
});
