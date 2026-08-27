import { motion } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { influencersApi, type MarketplaceInfluencer } from "@/lib/api/influencers";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { onImageError, pickPlaceholder } from "@/lib/placeholderImages";

// Shown only when the database has no marketplace-visible creators yet
const FALLBACK_CREATORS: MarketplaceInfluencer[] = [
  { _id: "f1", _creationTime: 0, name: "Ishaan Kapoor", category: "Fashion & Lifestyle", state: "Delhi", followers: "450K", engagement: "6.8%", profileImage: pickPlaceholder("people", "f1") },
  { _id: "f2", _creationTime: 0, name: "Ritika Sharma", category: "Beauty & Skincare", state: "Maharashtra", followers: "820K", engagement: "7.4%", profileImage: pickPlaceholder("people", "f2") },
  { _id: "f3", _creationTime: 0, name: "Arjun Nair", category: "Technology & Gadgets", state: "Karnataka", followers: "1.2M", engagement: "5.9%", profileImage: pickPlaceholder("people", "f3") },
  { _id: "f4", _creationTime: 0, name: "Meera Iyer", category: "Food & Dining", state: "Tamil Nadu", followers: "310K", engagement: "8.1%", profileImage: pickPlaceholder("people", "f4") },
  { _id: "f5", _creationTime: 0, name: "Kabir Singh", category: "Travel", state: "Punjab", followers: "680K", engagement: "6.2%", profileImage: pickPlaceholder("people", "f5") },
  { _id: "f6", _creationTime: 0, name: "Vivaan Malhotra", category: "Comedy & Entertainment", state: "Uttar Pradesh", followers: "2.1M", engagement: "9.2%", profileImage: pickPlaceholder("people", "f6") },
];

export default function Marketplace() {
  const { data: creators } = useQuery({
    queryKey: ["influencers", "marketplace"],
    queryFn: () => influencersApi.listMarketplace(),
  });

  const hasCreators = creators !== undefined && creators.length > 0;
  const displayCreators = creators === undefined ? [] : hasCreators ? creators : FALLBACK_CREATORS;

  return (
    <section className="py-12" id="marketplace">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-xs font-bold tracking-widest uppercase text-primary"
        >
          Influencer Network
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black mb-3 text-balance"
        >
          Vetted Marketplace
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-muted-foreground mb-10 max-w-lg"
        >
          Access India's top-performing creators across fashion, lifestyle, tech, and entertainment.
        </motion.p>

        {creators === undefined ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-52 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayCreators.map((c, i) => {
              return (
                <motion.div
                  key={c._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-6 rounded-2xl border border-border/50 bg-card/60 hover:border-primary/40 transition-all group"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <img
                      src={c.profileImage || pickPlaceholder("people", c._id)}
                      onError={onImageError("people", c._id)}
                      alt={c.name}
                      className="w-12 h-12 rounded-xl object-cover shrink-0 border border-border/40"
                    />
                    <div>
                      <div className="font-bold text-foreground">{c.name}</div>
                      <div className="text-xs text-muted-foreground">{c.category}{c.state ? ` · ${c.state}` : ""}</div>
                    </div>
                  </div>
                  <div className={`grid gap-3 mb-5 ${c.engagement && c.engagementRate ? "grid-cols-3" : c.engagement || c.engagementRate ? "grid-cols-2" : "grid-cols-1"}`}>
                    <div className="text-center p-3 rounded-xl bg-secondary/50 border border-border/30">
                      <div className="text-sm font-black text-foreground">{c.followers}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">Followers</div>
                    </div>
                    {c.engagement && (
                      <div className="text-center p-3 rounded-xl bg-secondary/50 border border-border/30">
                        <div className="text-sm font-black text-primary">{c.engagement}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">Engagement</div>
                      </div>
                    )}
                    {c.engagementRate && (
                      <div className="text-center p-3 rounded-xl bg-secondary/50 border border-border/30">
                        <div className="text-xs font-black text-foreground">{c.engagementRate}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">ER</div>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full py-2.5 rounded-xl bg-primary/10 border border-primary/30 text-primary text-sm font-bold hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer"
                  >
                    Hire Now
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <button
            onClick={() => {
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3 rounded-xl border border-primary/30 text-primary font-bold text-sm hover:bg-primary/10 transition-all cursor-pointer"
          >
            Explore Entire Marketplace Network
          </button>
        </motion.div>
      </div>
    </section>
  );
}
