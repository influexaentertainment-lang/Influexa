import { motion } from "motion/react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { influencersApi, type MarketplaceInfluencer } from "@/lib/api/influencers";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { BadgeCheck, MapPin, TrendingUp, PlayCircle, Video, Globe } from "lucide-react";
import { onImageError, pickPlaceholder } from "@/lib/placeholderImages";

// Shown only when the database has no marketplace-visible creators yet
const FALLBACK_CREATORS: MarketplaceInfluencer[] = [
  { _id: "f1", _creationTime: 0, name: "Ishaan Kapoor", category: "Fashion & Lifestyle", state: "Delhi", city: "New Delhi", followers: "450K", engagementRate: "6.8%", profileImage: pickPlaceholder("people", "f1"), platform: "Instagram", creatorType: "Mid-Tier", language: "Hindi" },
  { _id: "f2", _creationTime: 0, name: "Ritika Sharma", category: "Beauty & Skincare", state: "Maharashtra", city: "Mumbai", followers: "820K", engagementRate: "7.4%", profileImage: pickPlaceholder("people", "f2"), platform: "Instagram", creatorType: "Macro", language: "Hindi" },
  { _id: "f3", _creationTime: 0, name: "Arjun Nair", category: "Technology & Gadgets", state: "Karnataka", city: "Bengaluru", followers: "1.2M", engagementRate: "5.9%", profileImage: pickPlaceholder("people", "f3"), platform: "YouTube", creatorType: "Mega", language: "English" },
  { _id: "f4", _creationTime: 0, name: "Meera Iyer", category: "Food & Dining", state: "Tamil Nadu", city: "Chennai", followers: "310K", engagementRate: "8.1%", profileImage: pickPlaceholder("people", "f4"), platform: "Instagram", creatorType: "Mid-Tier", language: "Tamil" },
  { _id: "f5", _creationTime: 0, name: "Kabir Singh", category: "Travel", state: "Punjab", city: "Chandigarh", followers: "680K", engagementRate: "6.2%", profileImage: pickPlaceholder("people", "f5"), platform: "Instagram", creatorType: "Macro", language: "Punjabi" },
  { _id: "f6", _creationTime: 0, name: "Vivaan Malhotra", category: "Comedy & Entertainment", state: "Uttar Pradesh", city: "Lucknow", followers: "2.1M", engagementRate: "9.2%", profileImage: pickPlaceholder("people", "f6"), platform: "Instagram", creatorType: "Mega", language: "Hindi" },
];

const CATEGORIES = [
  "All", "Fashion & Lifestyle", "Beauty & Skincare", "Travel", "Food & Dining",
  "Automobile", "Technology & Gadgets", "Finance & Investment", "Education",
  "Health & Fitness", "Comedy & Entertainment", "Gaming", "Movies & OTT",
  "Music Promotion", "Regional Language", "Business & Entrepreneurship",
];

const TIERS = ["All Tiers", "Nano", "Micro", "Mid-Tier", "Macro", "Mega", "Celebrity"];
const PLATFORMS = ["All Platforms", "Instagram", "YouTube", "Both", "Regional"];

const TIER_INFO: Record<string, string> = {
  Nano: "1K–10K",
  Micro: "10K–100K",
  "Mid-Tier": "100K–500K",
  Macro: "500K–1M",
  Mega: "1M–5M",
  Celebrity: "5M+",
};

const PLATFORM_ICON: Record<string, React.ReactNode> = {
  Instagram: <PlayCircle className="w-3 h-3" />,
  YouTube: <Video className="w-3 h-3" />,
  Both: <Globe className="w-3 h-3" />,
  Regional: <Globe className="w-3 h-3" />,
};

const NETWORK_STATS = [
  { value: "25,000+", label: "Verified Creators" },
  { value: "18,000+", label: "Instagram Creators" },
  { value: "5,000+", label: "YouTube Creators" },
  { value: "2,000+", label: "Regional Influencers" },
  { value: "500+", label: "Celebrity & Macro" },
];

export default function VerifiedCreatorNetwork() {
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterTier, setFilterTier] = useState("all");
  const [filterPlatform, setFilterPlatform] = useState("all");

  const { data: creators } = useQuery({
    queryKey: ["influencers", "marketplace", filterCategory, filterTier, filterPlatform],
    queryFn: () =>
      influencersApi.listMarketplace({
        category: filterCategory !== "all" ? filterCategory : undefined,
        creatorType: filterTier !== "all" ? filterTier : undefined,
        platform: filterPlatform !== "all" ? filterPlatform : undefined,
      }),
  });

  const hasCreators = creators !== undefined && creators.length > 0;
  const displayCreators = hasCreators ? creators : FALLBACK_CREATORS;

  return (
    <section className="py-20 relative" id="marketplace">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_50%,oklch(0.4_0.28_300/0.07),transparent)]" />
      <div className="max-w-6xl mx-auto px-4 md:px-8 relative">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-xs font-bold tracking-widest uppercase text-primary"
        >
          India's Largest Regional Creator Network
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black text-balance mb-4"
        >
          25,000+ Verified Creators.<br />Pan India Coverage.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-muted-foreground max-w-2xl mb-10 leading-relaxed"
        >
          Connect with verified influencers across North India, South India, East India, West India,
          and the North East — enabling hyperlocal, multilingual, and national-scale campaigns from a single platform.
        </motion.p>

        {/* Network stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10"
        >
          {NETWORK_STATS.map((s) => (
            <div key={s.label} className="p-3 rounded-xl border border-primary/20 bg-primary/5 text-center">
              <div className="text-xl font-black text-primary">{s.value}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="flex flex-wrap gap-4 mb-10"
        >
          {[
            "Audience authenticity verified",
            "Engagement rate audited",
            "Brand-safe content history",
            "18 languages covered",
          ].map((badge) => (
            <div key={badge} className="flex items-center gap-2 text-xs text-muted-foreground">
              <BadgeCheck className="w-4 h-4 text-primary shrink-0" />
              {badge}
            </div>
          ))}
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {/* Category filter */}
          <div className="flex flex-wrap gap-1.5">
            {["All", "Fashion & Lifestyle", "Beauty & Skincare", "Travel", "Food & Dining", "Tech", "Comedy & Entertainment"].map((cat) => {
              const val = cat === "All" ? "all" : cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(val)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    filterCategory === val
                      ? "bg-primary border-primary text-primary-foreground"
                      : "border-border/50 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-10">
          {/* Tier filter */}
          <div className="flex flex-wrap gap-1.5">
            {TIERS.map((tier) => {
              const val = tier === "All Tiers" ? "all" : tier;
              return (
                <button
                  key={tier}
                  onClick={() => setFilterTier(val)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    filterTier === val
                      ? "bg-secondary border-border text-foreground"
                      : "border-border/40 text-muted-foreground hover:border-border hover:text-foreground"
                  }`}
                >
                  {tier}
                  {tier !== "All Tiers" && TIER_INFO[tier] && (
                    <span className="ml-1 opacity-60">({TIER_INFO[tier]})</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Creator cards */}
        {creators === undefined ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-56 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayCreators.map((c, i) => {
              return (
                <motion.div
                  key={c._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (i % 6) * 0.08 }}
                  className="p-5 rounded-2xl border border-border/50 bg-card/60 hover:border-primary/40 hover:bg-card/80 transition-all group"
                >
                  {/* Avatar + name */}
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={c.profileImage || pickPlaceholder("people", c._id)}
                      onError={onImageError("people", c._id)}
                      alt={c.name}
                      loading="lazy"
                      className="w-12 h-12 rounded-xl object-cover shrink-0 border border-border/40"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <div className="font-bold text-foreground truncate">{c.name}</div>
                        <BadgeCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                      </div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1 flex-wrap mt-0.5">
                        {c.category && <span>{c.category}</span>}
                        {c.state && (
                          <>
                            <span>·</span>
                            <MapPin className="w-3 h-3 inline shrink-0" />
                            <span>{c.city ? `${c.city}, ${c.state}` : c.state}</span>
                          </>
                        )}
                      </div>
                    </div>
                    {c.platform && (
                      <div className="text-muted-foreground shrink-0">
                        {PLATFORM_ICON[c.platform] ?? <Globe className="w-3 h-3" />}
                      </div>
                    )}
                  </div>

                  {/* Tier badge */}
                  {c.creatorType && (
                    <div className="mb-3">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md border border-primary/30 bg-primary/10 text-primary">
                        {c.creatorType} {TIER_INFO[c.creatorType] ? `· ${TIER_INFO[c.creatorType]}` : ""}
                      </span>
                    </div>
                  )}

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="text-center p-2.5 rounded-xl bg-secondary/50 border border-border/30">
                      <div className="text-sm font-black text-foreground truncate">{c.followers}</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">Followers</div>
                    </div>
                    <div className="text-center p-2.5 rounded-xl bg-secondary/50 border border-border/30">
                      <div className="text-sm font-black text-primary flex items-center justify-center gap-0.5">
                        <TrendingUp className="w-3 h-3" />
                        {c.engagementRate ?? c.engagement ?? "—"}
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">Engagement</div>
                    </div>
                    <div className="text-center p-2.5 rounded-xl bg-secondary/50 border border-border/30">
                      <div className="text-[10px] font-black text-foreground truncate">{c.language ?? "—"}</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">Language</div>
                    </div>
                  </div>

                  <button
                    onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                    className="w-full py-2.5 rounded-xl bg-primary/10 border border-primary/30 text-primary text-sm font-bold hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer"
                  >
                    Book This Creator
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-sm text-muted-foreground mb-4">
            Our full database of 25,000+ verified creators is available exclusively for campaign briefs.
          </p>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3 rounded-xl border border-primary/40 text-primary font-bold text-sm hover:bg-primary/10 transition-all cursor-pointer"
          >
            Request a Custom Creator Brief →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
