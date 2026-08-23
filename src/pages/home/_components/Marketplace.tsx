import { motion } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { influencersApi } from "@/lib/api/influencers.ts";
import { Skeleton } from "@/components/ui/skeleton.tsx";

// Gradient palette cycling for influencers without a custom color
const gradients = [
  "from-pink-500 to-purple-600",
  "from-blue-500 to-cyan-500",
  "from-green-500 to-emerald-400",
  "from-orange-500 to-yellow-400",
  "from-purple-500 to-pink-500",
  "from-red-500 to-orange-400",
];

export default function Marketplace() {
  const { data: creators } = useQuery({
    queryKey: ["influencers", "marketplace"],
    queryFn: () => influencersApi.listMarketplace(),
  });

  const hasCreators = creators !== undefined && creators.length > 0;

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
        ) : !hasCreators ? (
          <div className="py-16 text-center rounded-2xl border border-border/30 text-muted-foreground text-sm">
            Our marketplace is being updated with fresh talent. Check back soon or{" "}
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="text-primary underline underline-offset-2 cursor-pointer"
            >
              get in touch
            </button>{" "}
            to request a specific creator profile.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {creators.map((c, i) => {
              const initials = c.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
              const gradient = gradients[i % gradients.length];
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
                    {c.profileImage ? (
                      <img
                        src={c.profileImage}
                        alt={c.name}
                        className="w-12 h-12 rounded-xl object-cover shrink-0 border border-border/40"
                      />
                    ) : (
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-black text-sm shrink-0`}>
                        {initials}
                      </div>
                    )}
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
