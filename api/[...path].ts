import { Hono } from "hono";
import { handle } from "hono/vercel";
import { ApiError } from "./_lib/http";
import campaigns from "./_routes/campaigns";
import caseStudies from "./_routes/caseStudies";
import clientLogos from "./_routes/clientLogos";
import contacts from "./_routes/contacts";
import influencers from "./_routes/influencers";
import leads from "./_routes/leads";
import mediaGallery from "./_routes/mediaGallery";
import popups from "./_routes/popups";
import siteSettings from "./_routes/siteSettings";
import team from "./_routes/team";
import teamMembers from "./_routes/teamMembers";
import testimonials from "./_routes/testimonials";
import users from "./_routes/users";

// Single serverless function fronting the whole REST API (Vercel's Hobby
// plan caps a deployment at 12 functions — one function routing everything
// internally via Hono comfortably stays under that, regardless of how many
// resource domains this grows to).
const app = new Hono().basePath("/api");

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

export default handle(app);
