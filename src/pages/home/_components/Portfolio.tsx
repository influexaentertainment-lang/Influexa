import { useState } from "react";
import { motion } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { campaignsApi } from "@/lib/api/campaigns.ts";
import { Skeleton } from "@/components/ui/skeleton.tsx";

// Shown only when admin has not added any campaigns yet
const FALLBACK_CAMPAIGNS = [
  {
    _id: "f1",
    title: "Bollywood Blockbuster Launch",
    brand: "Excel Entertainment",
    campaignType: "Movies",
    description: "Viral premiere campaign reaching 8M+ views in 48 hours.",
    imageUrl: "https://images.unsplash.com/photo-1705147651064-36aedc005020?w=600&q=80",
    reach: "8M+ Views",
    status: "completed" as const,
  },
  {
    _id: "f2",
    title: "Chart-Topping Music Drop",
    brand: "T-Series",
    campaignType: "Music",
    description: "Hook-step challenge generating 200K+ user-created reels.",
    imageUrl: "https://images.unsplash.com/photo-1675586071314-848e1c77d8b5?w=600&q=80",
    reach: "200K+ Reels",
    status: "completed" as const,
  },
  {
    _id: "f3",
    title: "Regional Retail Expansion",
    brand: "Reliance Retail",
    campaignType: "Regional",
    description: "Pan-India regional campaign in 8 languages, 28 states.",
    imageUrl: "https://images.unsplash.com/photo-1759568558557-72e79f7c86e4?w=600&q=80",
    reach: "120K+ Acquisitions",
    status: "completed" as const,
  },
  {
    _id: "f4",
    title: "Celebrity OTT Launch",
    brand: "Netflix India",
    campaignType: "PR",
    description: "Star-studded PR campaign for India's biggest OTT premiere.",
    imageUrl: "https://images.unsplash.com/photo-1713981273086-2c6f3e99a92d?w=600&q=80",
    reach: "12M+ Reach",
    status: "completed" as const,
  },
];

type DisplayCampaign = {
  _id: string;
  title: string;
  brand: string;
  campaignType?: string;
  description?: string;
  imageUrl?: string;
  reach?: string;
  views?: string;
  roi?: string;
  status: string;
};

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all");
  const { data: dbCampaigns } = useQuery({
    queryKey: ["campaigns", "list"],
    queryFn: () => campaignsApi.list(),
  });

  const allCampaigns: DisplayCampaign[] =
    dbCampaigns && dbCampaigns.length > 0
      ? (dbCampaigns as DisplayCampaign[])
      : FALLBACK_CAMPAIGNS;

  // Build dynamic filter tabs from campaign types that exist
  const types = Array.from(
    new Set(
      allCampaigns
        .map((c) => c.campaignType ?? "Other")
        .filter(Boolean)
    )
  );
  const filters = [{ key: "all", label: "All Work" }, ...types.map((t) => ({ key: t, label: t }))];

  const filtered =
    activeFilter === "all"
      ? allCampaigns
      : allCampaigns.filter((c) => (c.campaignType ?? "Other") === activeFilter);

  const statLabel = (c: DisplayCampaign) =>
    c.reach ?? c.views ?? c.roi ?? null;

  return (
    <section className="py-12" id="work">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-xs font-bold tracking-widest uppercase text-primary"
        >
          Latest Work
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black mb-8 text-balance"
        >
          Campaigns That Moved India
        </motion.h2>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeFilter === f.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/50 text-muted-foreground hover:text-foreground border border-border/50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {dbCampaigns === undefined ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[3/4] rounded-2xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            No campaigns in this category yet.
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((c, i) => (
              <motion.div
                key={c._id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative rounded-2xl overflow-hidden aspect-[3/4] group cursor-pointer border border-border/30"
              >
                {c.imageUrl ? (
                  <img
                    src={c.imageUrl}
                    alt={c.title}
                    width={600}
                    height={800}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-violet-900/60 to-purple-800/40 flex items-center justify-center">
                    <span className="text-4xl font-black text-white/20">{c.brand[0]}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                {c.campaignType && (
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 text-xs font-bold rounded-md bg-primary/80 text-white uppercase tracking-wide">
                      {c.campaignType}
                    </span>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  {statLabel(c) && (
                    <div className="text-primary font-black text-lg mb-1">{statLabel(c)}</div>
                  )}
                  <div className="text-white font-bold text-sm">{c.title}</div>
                  <div className="text-white/60 text-xs mt-1">{c.brand}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
