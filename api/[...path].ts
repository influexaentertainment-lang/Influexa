import { Hono } from "hono";
import { handle } from "hono/vercel";
import { ApiError } from "./_lib/http.js";
import auth from "./_routes/auth.js";
import campaigns from "./_routes/campaigns.js";
import caseStudies from "./_routes/caseStudies.js";
import clientLogos from "./_routes/clientLogos.js";
import contacts from "./_routes/contacts.js";
import influencers from "./_routes/influencers.js";
import leads from "./_routes/leads.js";
import mediaGallery from "./_routes/mediaGallery.js";
import popups from "./_routes/popups.js";
import siteSettings from "./_routes/siteSettings.js";
import team from "./_routes/team.js";
import teamMembers from "./_routes/teamMembers.js";
import testimonials from "./_routes/testimonials.js";
import users from "./_routes/users.js";

// Single serverless function fronting the whole REST API (Vercel's Hobby
// plan caps a deployment at 12 functions — one function routing everything
// internally via Hono comfortably stays under that, regardless of how many
// resource domains this grows to).
const app = new Hono().basePath("/api");

app.route("/auth", auth);
app.route("/campaigns", campaigns);
app.route("/case-studies", caseStudies);
app.route("/client-logos", clientLogos);
app.route("/contacts", contacts);
app.route("/influencers", influencers);
app.route("/leads", leads);
app.route("/media-gallery", mediaGallery);
app.route("/popups", popups);
app.route("/site-settings", siteSettings);
app.route("/team", team);
app.route("/team-members", teamMembers);
app.route("/testimonials", testimonials);
app.route("/users", users);

app.onError((err, c) => {
  if (err instanceof ApiError) {
    return c.json({ error: { code: err.code, message: err.message } }, err.status);
  }
  console.error(err);
  return c.json({ error: { code: "INTERNAL_ERROR", message: "Internal server error" } }, 500);
});

// Vercel's Node.js runtime only auto-detects the Web Fetch-style handler
// (request: Request) => Response via named per-method exports (the same
// convention Next.js route handlers use) — a bare `export default` that
// returns a Response is silently treated as the legacy (req, res) => void
// signature instead, so the real Response gets dropped and every request
// hangs until it times out. Exporting each method Hono actually serves
// fixes that; can't use the Edge runtime instead since the `postgres`
// driver needs real Node TCP sockets.
const fetchHandler = handle(app);
export const fetch = fetchHandler;
export const GET = fetchHandler;
export const POST = fetchHandler;
export const PUT = fetchHandler;
export const PATCH = fetchHandler;
export const DELETE = fetchHandler;
