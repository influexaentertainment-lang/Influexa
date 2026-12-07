import {
  boolean,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

// Status/role/category fields are plain `text` rather than pg enums: the
// original Convex schema modeled them as string unions, they're validated
// at the API boundary (see api/_lib/validation.ts), and text keeps adding a
// new status value a plain migration instead of an enum ALTER.

// ── Users & Auth ──────────────────────────────────────────────
export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tokenIdentifier: text("token_identifier").notNull(),
    name: text("name"),
    email: text("email"),
    role: text("role"), // "super_admin" | "user"
    isAdmin: boolean("is_admin"), // legacy field, kept for backward compat
    passwordHash: text("password_hash"), // scrypt hash, see api/_lib/session.ts
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [uniqueIndex("users_by_token").on(t.tokenIdentifier)],
);

// ── Influencer CRM ────────────────────────────────────────────
export const influencers = pgTable(
  "influencers",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    email: text("email"),
    phone: text("phone"),
    instagram: text("instagram"),
    youtube: text("youtube"),
    category: text("category").notNull(),
    language: text("language"),
    state: text("state"),
    city: text("city"),
    followers: text("followers").notNull(), // e.g. "250K"
    followersCount: integer("followers_count"),
    engagementRate: text("engagement_rate"),
    costPerReel: text("cost_per_reel"),
    costPerStory: text("cost_per_story"),
    costPerPost: text("cost_per_post"),
    profileImage: text("profile_image"),
    bio: text("bio"),
    status: text("status").notNull(), // "active" | "inactive" | "blacklisted"
    showInMarketplace: boolean("show_in_marketplace"),
    platform: text("platform"),
    gender: text("gender"),
    creatorType: text("creator_type"),
    availabilityStatus: text("availability_status"),
    showInCreatorCorner: boolean("show_in_creator_corner"),
    // Legacy fields kept for backward compat
    niche: text("niche"),
    rate: text("rate"),
    engagement: text("engagement"),
    tags: text("tags").array(),
    location: text("location"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [
    index("influencers_by_category").on(t.category),
    index("influencers_by_status").on(t.status),
    index("influencers_by_state").on(t.state),
  ],
);

// ── Campaign CMS ──────────────────────────────────────────────
export const campaigns = pgTable(
  "campaigns",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    brand: text("brand").notNull(),
    industry: text("industry"),
    campaignType: text("campaign_type"),
    budget: text("budget"),
    reach: text("reach"),
    views: text("views"),
    engagementRate: text("engagement_rate"),
    roi: text("roi"),
    imageUrl: text("image_url"),
    videoUrl: text("video_url"),
    description: text("description"),
    status: text("status").notNull(), // "planning" | "active" | "completed" | "paused"
    featured: boolean("featured"),
    // Legacy fields
    category: text("category"),
    stats: text("stats"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [
    index("campaigns_by_status").on(t.status),
    index("campaigns_by_featured").on(t.featured),
  ],
);

// ── Case Studies ──────────────────────────────────────────────
export const caseStudies = pgTable(
  "case_studies",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    brand: text("brand").notNull(),
    industry: text("industry"),
    objective: text("objective"),
    execution: text("execution"),
    results: text("results"),
    reach: text("reach"),
    views: text("views"),
    engagementRate: text("engagement_rate"),
    roi: text("roi"),
    coverImage: text("cover_image"),
    mediaGallery: text("media_gallery").array(),
    videoLink: text("video_link"),
    pdfLink: text("pdf_link"),
    featured: boolean("featured"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("case_studies_by_featured").on(t.featured)],
);

// ── Testimonials ──────────────────────────────────────────────
export const testimonials = pgTable(
  "testimonials",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    clientName: text("client_name").notNull(),
    company: text("company"),
    designation: text("designation"),
    photo: text("photo"),
    review: text("review").notNull(),
    rating: integer("rating"),
    featured: boolean("featured"),
    // Legacy fields
    name: text("name"),
    role: text("role"),
    quote: text("quote"),
    gradient: text("gradient"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("testimonials_by_featured").on(t.featured)],
);

// ── Leads / Brand Inquiries ────────────────────────────────────
export const leads = pgTable(
  "leads",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    companyName: text("company_name").notNull(),
    contactPerson: text("contact_person").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    budget: text("budget"),
    requirement: text("requirement"),
    campaignObjective: text("campaign_objective"),
    status: text("status").notNull(), // new | contacted | proposal_sent | negotiation | won | lost
    notes: text("notes"),
    source: text("source"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("leads_by_status").on(t.status)],
);

// ── Client Logos ──────────────────────────────────────────────
export const clientLogos = pgTable("client_logos", {
  id: uuid("id").primaryKey().defaultRandom(),
  brandName: text("brand_name").notNull(),
  logoUrl: text("logo_url"),
  websiteUrl: text("website_url"),
  displayOrder: integer("display_order"),
  active: boolean("active"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// ── Team Members ──────────────────────────────────────────────
export const teamMembers = pgTable("team_members", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  designation: text("designation").notNull(),
  photo: text("photo"),
  bio: text("bio"),
  linkedin: text("linkedin"),
  displayOrder: integer("display_order"),
  active: boolean("active"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// ── Media Gallery ─────────────────────────────────────────────
export const mediaGallery = pgTable(
  "media_gallery",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title"),
    mediaType: text("media_type").notNull(), // "image" | "video" | "reel"
    url: text("url").notNull(), // direct URL — no file-upload storage backend
    thumbnailUrl: text("thumbnail_url"),
    campaign: text("campaign"),
    active: boolean("active"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("media_gallery_by_media_type").on(t.mediaType)],
);

// ── Site Settings ─────────────────────────────────────────────
export const siteSettings = pgTable(
  "site_settings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    key: text("key").notNull(),
    value: text("value").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [uniqueIndex("site_settings_by_key").on(t.key)],
);

// ── Popup Settings ────────────────────────────────────────────
export const popupSettings = pgTable("popup_settings", {
  id: uuid("id").primaryKey().defaultRandom(),
  enabled: boolean("enabled").notNull(),
  title: text("title").notNull(),
  text: text("text").notNull(),
  cta1Label: text("cta1_label").notNull(),
  cta2Label: text("cta2_label"),
  cta2Url: text("cta2_url"),
  delaySeconds: integer("delay_seconds").notNull(),
  exitIntentEnabled: boolean("exit_intent_enabled").notNull(),
  exitIntentTitle: text("exit_intent_title").notNull(),
  exitIntentText: text("exit_intent_text").notNull(),
  exitIntentCta: text("exit_intent_cta").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// ── Popup Analytics ───────────────────────────────────────────
export const popupEvents = pgTable(
  "popup_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    eventType: text("event_type").notNull(), // view | submit | whatsapp | close
    source: text("source"), // "timed" | "exit"
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("popup_events_by_event_type").on(t.eventType)],
);

// ── Activity Logs ─────────────────────────────────────────────
export const activityLogs = pgTable(
  "activity_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    adminId: uuid("admin_id")
      .notNull()
      .references(() => users.id),
    action: text("action").notNull(),
    entity: text("entity"),
    entityId: text("entity_id"),
    details: text("details"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("activity_logs_by_admin_id").on(t.adminId)],
);

// ── Legacy tables (kept for backward compat / not yet wired to the API) ──
export const activeCampaigns = pgTable(
  "active_campaigns",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    brand: text("brand").notNull(),
    category: text("category").notNull(), // movie | music | regional | pr
    budget: text("budget"),
    startDate: text("start_date").notNull(),
    endDate: text("end_date"),
    status: text("status").notNull(),
    notes: text("notes"),
    influencerIds: uuid("influencer_ids").array().notNull().default([]),
    objective: text("objective"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("active_campaigns_by_status").on(t.status)],
);

export const brandInquiries = pgTable("brand_inquiries", {
  id: uuid("id").primaryKey().defaultRandom(),
  companyName: text("company_name").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  budget: text("budget"),
  message: text("message").notNull(),
  status: text("status").notNull(), // new | contacted | closed
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const influencerApplications = pgTable("influencer_applications", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  instagram: text("instagram"),
  youtube: text("youtube"),
  niche: text("niche"),
  followers: text("followers"),
  message: text("message"),
  status: text("status").notNull(), // pending | approved | rejected
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
