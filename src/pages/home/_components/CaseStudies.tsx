import { motion } from "motion/react";
import { TrendingUp, ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { caseStudiesApi } from "@/lib/api/caseStudies";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { onImageError, pickPlaceholder } from "@/lib/placeholderImages";

// Shown only when admin has not added any case studies yet
const FALLBACK = [
  {
    _id: "f1",
    brand: "Food Delivery Startup",
    title: "Hyper-Local Expansion Surge",
    reach: "450K+",
    statLabel: "Engagements in 30 days",
    results:
      "120 micro-influencers across Tier 2 cities drove hyper-local awareness, resulting in 450K+ engagements in 30 days.",
    featured: true,
  },
  {
    _id: "f2",
    brand: "D2C Skincare Brand",
    title: "Digital Beauty Brand Launch",
    roi: "4.2× ROI",
    statLabel: "1.2M+ organic reach in 45 days",
    results:
      "Product seeding with beauty creators on Instagram drove a 4.2× return on ad spend and 1.2M organic reach in 45 days.",
    featured: true,
  },
  {
    _id: "f3",
    brand: "Regional Retail Chain",
    title: "Omnichannel Success Scale",
    reach: "120K+",
    statLabel: "New customer acquisitions",
    results:
      "Regional language campaigns in Marathi, Punjabi, and Tamil drove 120K+ new customer acquisitions over 60 days.",
    featured: true,
  },
];

type FallbackCS = (typeof FALLBACK)[number];

type DbCS = {
  _id: string;
  title: string;
  brand: string;
  industry?: string;
  results?: string;
  reach?: string;
  views?: string;
  roi?: string;
  engagementRate?: string;
  objective?: string;
  coverImage?: string;
  featured?: boolean;
};

type DisplayCS = {
  id: string;
  brand: string;
  title: string;
  headline: string;
  statLabel: string;
  summary: string;
  coverImage?: string;
};

function toDisplay(cs: DbCS, index: number): DisplayCS {
  const headline = cs.roi ?? cs.reach ?? cs.views ?? cs.engagementRate ?? "—";
  const statLabel =
    cs.views
      ? `${cs.views} Views`
      : cs.reach
      ? `${cs.reach} Reach`
      : cs.engagementRate
      ? `${cs.engagementRate} Engagement`
      : cs.industry ?? "";
  return {
    id: cs._id,
    brand: cs.brand,
    title: cs.title,
    headline,
    statLabel,
    summary: cs.results ?? cs.objective ?? "",
    coverImage: cs.coverImage,
  };
}

function fallbackToDisplay(cs: FallbackCS): DisplayCS {
  return {
    id: cs._id,
    brand: cs.brand,
    title: cs.title,
    headline: cs.roi ?? cs.reach ?? "—",
    statLabel: cs.statLabel,
    summary: cs.results,
    coverImage: undefined,
  };
}

export default function CaseStudies() {
  const { data: dbCaseStudies } = useQuery({
    queryKey: ["caseStudies", "list", { featured: true }],
    queryFn: () => caseStudiesApi.list({ featured: true }),
  });

  const isLoading = dbCaseStudies === undefined;
  const items: DisplayCS[] =
    isLoading
      ? []
      : dbCaseStudies.length > 0
      ? (dbCaseStudies as DbCS[]).slice(0, 6).map(toDisplay)
      : FALLBACK.map(fallbackToDisplay);

  return (
    <section className="py-12" id="case-studies">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-xs font-bold tracking-widest uppercase text-primary"
        >
          Proven Results
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black mb-3 text-balance"
        >
          Case Studies: Growth in Action
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-muted-foreground mb-12 max-w-xl"
        >
          We combine creativity with performance data to drive unparalleled results for India's most ambitious brands.
        </motion.p>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-72 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items.map((cs, i) => (
              <motion.div
                key={cs.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="rounded-2xl border border-border/50 bg-card/50 hover:border-primary/30 transition-all group overflow-hidden"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={cs.coverImage || pickPlaceholder("campaign", cs.id)}
                    onError={onImageError("campaign", cs.id)}
                    alt={cs.title}
                    width={1280}
                    height={720}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                <div className="p-7">
                  <div className="flex items-start justify-between mb-5">
                    <div>
                      <div className="text-xs text-muted-foreground font-semibold mb-1">{cs.brand}</div>
                      <h3 className="font-black text-base text-foreground">{cs.title}</h3>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 ml-2">
                      <TrendingUp className="w-4 h-4 text-primary" />
                    </div>
                  </div>

                  <div className="mb-5">
                    <div className="text-3xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      {cs.headline}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">{cs.statLabel}</div>
                  </div>

                  {cs.summary && (
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4">{cs.summary}</p>
                  )}

                  <button
                    onClick={() =>
                      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="flex items-center gap-1 text-xs text-primary font-semibold hover:gap-2 transition-all cursor-pointer group/btn"
                  >
                    Get a similar result
                    <ArrowRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
