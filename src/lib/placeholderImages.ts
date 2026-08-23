import type { SyntheticEvent } from "react";

// Curated Unsplash CDN photo IDs, grouped by what they depict. Used both as
// demo seed data (src/db/seed.ts) and as runtime <img onError> fallbacks
// wherever a stored image URL is missing or fails to load at runtime.
//
// Every ID here was verified to resolve with HTTP 200 before being added —
// don't add a new one without checking it actually loads.

function unsplash(id: string, width = 800): string {
  return `https://images.unsplash.com/photo-${id}?q=80&w=${width}&auto=format&fit=crop`;
}

const PEOPLE_IDS = [
  "1544005313-94ddf0286df2",
  "1573497019940-1c28c88b4f3e",
  "1519085360753-af0119f7cbe7",
  "1500648767791-00dcc994a43e",
  "1560250097-0b93528c311a",
  "1508214751196-bcfd4ca60f91",
  "1580489944761-15a19d654956",
  "1487412720507-e7ab37603c6f",
  "1519389950473-47ba0277781c",
  "1573496359142-b8d87734a5a2",
  "1531123897727-8f129e1688ce",
];

const WORKPLACE_IDS = [
  "1522071820081-009f0129c71c",
  "1521737604893-d14cc237f11d",
  "1573164713988-8665fc963095",
  "1552664730-d307ca884978",
  "1600880292203-757bb62b4baf",
  "1571019613454-1cb2f99b2d8b",
  "1531482615713-2afd69097998",
  "1519337265831-281ec6cc8514",
  "1552581234-26160f608093",
  "1556761175-5973dc0f32e7",
  "1542744173-8e7e53415bb0",
  "1543269865-cbf427effbad",
  "1517245386807-bb43f82c33c4",
];

const CAMPAIGN_IDS = [
  "1560179707-f14e90ef3623",
  "1600880292203-757bb62b4baf",
  "1519337265831-281ec6cc8514",
  "1573164713988-8665fc963095",
  "1531482615713-2afd69097998",
];

const BRANDMARK_IDS = [
  "1618005182384-a83a8bd57fbe",
  "1553356084-58ef4a67b2a7",
  "1550684848-fac1c5b4e853",
  "1620121692029-d088224ddc74",
  "1541701494587-cb58502866ab",
  "1550859492-d5da9d8e45f3",
  "1614851099511-773084f6911d",
];

export const PLACEHOLDER_IMAGES = {
  /** Headshots — team members, testimonial clients. */
  people: PEOPLE_IDS.map((id) => unsplash(id)),
  /** Office / creator lifestyle shots — media gallery, "life at" content. */
  workplace: WORKPLACE_IDS.map((id) => unsplash(id, 1000)),
  /** Marketing / success-moment shots — campaign & case-study covers. */
  campaign: CAMPAIGN_IDS.map((id) => unsplash(id, 1200)),
  /** Abstract gradients — stand-ins for client brand logos. */
  brandmark: BRANDMARK_IDS.map((id) => unsplash(id, 400)),
} as const;

export type PlaceholderCategory = keyof typeof PLACEHOLDER_IMAGES;

// Deterministic pick so the same item always shows the same fallback image
// instead of a different random one on every re-render.
export function pickPlaceholder(category: PlaceholderCategory, seed: string): string {
  const list = PLACEHOLDER_IMAGES[category];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return list[hash % list.length];
}

// Ready-to-use onError handler: swaps a broken <img> to a deterministic
// placeholder for its category, seeded by e.g. the row's _id.
export function onImageError(category: PlaceholderCategory, seed: string) {
  return (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    img.onerror = null; // avoid a loop if the placeholder itself ever fails
    img.src = pickPlaceholder(category, seed);
  };
}
