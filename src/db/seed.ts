// Demo/dev data seeder. Populates a handful of rows into an otherwise-empty
// database so the marketing site's dynamic sections (media gallery, client
// logos, team, case studies, testimonials) have something real to render
// instead of falling back to placeholder/empty states.
//
// Idempotent: each table is only seeded if it's currently empty, so running
// this again after real content has been added (via the admin panel) is a
// harmless no-op rather than a pile of duplicates.
//
// Run with: pnpm db:seed

import type { PgTable } from "drizzle-orm/pg-core";
import { PLACEHOLDER_IMAGES } from "../lib/placeholderImages";

// Load DATABASE_URL from .env.local (falling back to .env) before ./index
// is imported below — that module reads process.env.DATABASE_URL at import
// time, so this has to happen first via a dynamic import rather than a
// static one (static imports are evaluated before this file's own code).
for (const file of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(file);
    break;
  } catch {
    // try the next candidate; if neither exists, rely on already-exported env vars
  }
}

const { db } = await import("./index");
const schema = await import("./schema");

async function seedIfEmpty<T extends Record<string, unknown>>(
  label: string,
  table: PgTable,
  rows: T[],
): Promise<void> {
  const existing = await db.select().from(table);
  if (existing.length > 0) {
    console.log(`- ${label}: already has ${existing.length} row(s), skipping`);
    return;
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- generic helper, exact insert shape is guaranteed by call sites below
  await db.insert(table).values(rows as any[]);
  console.log(`+ ${label}: inserted ${rows.length} row(s)`);
}

async function main() {
  console.log("Seeding demo data...\n");

  await seedIfEmpty("mediaGallery", schema.mediaGallery, [
    { title: "Content Shoot Day", mediaType: "image", url: PLACEHOLDER_IMAGES.workplace[0], campaign: "Studio Life", active: true },
    { title: "Strategy Huddle", mediaType: "image", url: PLACEHOLDER_IMAGES.workplace[3], campaign: "Behind the Scenes", active: true },
    { title: "Creator Meetup", mediaType: "image", url: PLACEHOLDER_IMAGES.workplace[5], campaign: "Community", active: true },
    { title: "Late-Night Edit Session", mediaType: "image", url: PLACEHOLDER_IMAGES.workplace[7], campaign: "Studio Life", active: true },
    { title: "Brainstorm Wall", mediaType: "image", url: PLACEHOLDER_IMAGES.workplace[3], campaign: "Behind the Scenes", active: true },
    { title: "On-Set Directing", mediaType: "image", url: PLACEHOLDER_IMAGES.workplace[9], campaign: "Studio Life", active: true },
    { title: "Weekly Wrap-Up", mediaType: "image", url: PLACEHOLDER_IMAGES.workplace[10], campaign: "Community", active: true },
    { title: "Client Pitch Prep", mediaType: "image", url: PLACEHOLDER_IMAGES.workplace[1], campaign: "Behind the Scenes", active: true },
    { title: "Team Offsite", mediaType: "image", url: PLACEHOLDER_IMAGES.workplace[6], campaign: "Community", active: true },
  ]);

  await seedIfEmpty("clientLogos", schema.clientLogos, [
    { brandName: "Nova Retail", logoUrl: PLACEHOLDER_IMAGES.brandmark[0], displayOrder: 1, active: true },
    { brandName: "Bloom Cosmetics", logoUrl: PLACEHOLDER_IMAGES.brandmark[1], displayOrder: 2, active: true },
    { brandName: "Zenith Foods", logoUrl: PLACEHOLDER_IMAGES.brandmark[2], displayOrder: 3, active: true },
    { brandName: "Pulse Fitness", logoUrl: PLACEHOLDER_IMAGES.brandmark[3], displayOrder: 4, active: true },
    { brandName: "Aurora Beauty", logoUrl: PLACEHOLDER_IMAGES.brandmark[4], displayOrder: 5, active: true },
    { brandName: "Vertex Technologies", logoUrl: PLACEHOLDER_IMAGES.brandmark[5], displayOrder: 6, active: true },
    { brandName: "Solace Wellness", logoUrl: PLACEHOLDER_IMAGES.brandmark[6], displayOrder: 7, active: true },
  ]);

  await seedIfEmpty("teamMembers", schema.teamMembers, [
    { name: "Aditi Sharma", designation: "Founder & CEO", photo: PLACEHOLDER_IMAGES.people[2], bio: "10+ years scaling influencer-led growth for D2C and entertainment brands.", displayOrder: 1, active: true },
    { name: "Rohan Mehta", designation: "Head of Strategy", photo: PLACEHOLDER_IMAGES.people[3], bio: "Turns campaign briefs into data-backed creator strategy.", displayOrder: 2, active: true },
    { name: "Priya Nair", designation: "Creative Director", photo: PLACEHOLDER_IMAGES.people[1], bio: "Leads brand storytelling across every campaign we ship.", displayOrder: 3, active: true },
    { name: "Karan Verma", designation: "Talent Partnerships Lead", photo: PLACEHOLDER_IMAGES.people[4], bio: "Manages relationships across our 25,000+ creator network.", displayOrder: 4, active: true },
    { name: "Simran Kaur", designation: "Client Success Manager", photo: PLACEHOLDER_IMAGES.people[8], bio: "Keeps every brand partnership on track from kickoff to results.", displayOrder: 5, active: true },
    { name: "Devansh Rao", designation: "Performance Analyst", photo: PLACEHOLDER_IMAGES.people[5], bio: "Turns campaign data into the numbers that matter.", displayOrder: 6, active: true },
  ]);

  await seedIfEmpty("caseStudies", schema.caseStudies, [
    {
      title: "Hyper-Local Expansion Surge",
      brand: "Food Delivery Startup",
      industry: "Food & Beverage",
      objective: "Drive awareness in Tier 2 cities ahead of a regional launch.",
      results: "120 micro-influencers across Tier 2 cities drove hyper-local awareness, resulting in 450K+ engagements in 30 days.",
      reach: "450K+",
      engagementRate: "8.2%",
      coverImage: PLACEHOLDER_IMAGES.campaign[0],
      featured: true,
    },
    {
      title: "Digital Beauty Brand Launch",
      brand: "D2C Skincare Brand",
      industry: "Beauty & Personal Care",
      objective: "Launch a new skincare line with an organic-first creator strategy.",
      results: "Product seeding with beauty creators on Instagram drove a 4.2x return on ad spend and 1.2M organic reach in 45 days.",
      roi: "4.2x ROI",
      views: "1.2M+",
      coverImage: PLACEHOLDER_IMAGES.campaign[1],
      featured: true,
    },
    {
      title: "Omnichannel Success Scale",
      brand: "Regional Retail Chain",
      industry: "Retail",
      objective: "Grow new-customer acquisition across three regional markets.",
      results: "Regional language campaigns in Marathi, Punjabi, and Tamil drove 120K+ new customer acquisitions over 60 days.",
      reach: "120K+",
      coverImage: PLACEHOLDER_IMAGES.campaign[2],
      featured: true,
    },
  ]);

  await seedIfEmpty("testimonials", schema.testimonials, [
    { clientName: "Ananya Kapoor", company: "Nova Retail", designation: "Marketing Director", photo: PLACEHOLDER_IMAGES.people[6], review: "Influexa redefined our approach to influencer marketing. Their data-driven strategy and quality pool of creators delivered results far beyond our expectations.", rating: 5, featured: true },
    { clientName: "Vikram Malhotra", company: "Zenith Foods", designation: "Brand Manager", photo: PLACEHOLDER_IMAGES.people[7], review: "The team's regional-language campaign strategy helped us reach markets we'd never cracked before. Genuinely impressive execution.", rating: 5, featured: true },
    { clientName: "Neha Joshi", company: "Bloom Cosmetics", designation: "Founder", photo: PLACEHOLDER_IMAGES.people[9], review: "From strategy to reporting, everything was transparent and results-focused. Our best-performing campaign to date.", rating: 5, featured: true },
  ]);

  console.log("\nDone.");
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
