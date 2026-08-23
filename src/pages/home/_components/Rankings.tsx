import { motion } from "motion/react";
import { Award } from "lucide-react";

const recognitions = [
  {
    icon: "🏆",
    title: "Pan-India Coverage",
    desc: "Campaigns active across 28 states and 8 languages — one of the most geographically diverse influencer networks in India.",
  },
  {
    icon: "📈",
    title: "500+ Campaigns Executed",
    desc: "From D2C beauty launches to Bollywood premieres, we've managed campaigns across every major category.",
  },
  {
    icon: "🎯",
    title: "Avg. 12× Return on Ad Spend",
    desc: "Our performance-led model consistently delivers measurable ROI, tracked via third-party analytics.",
  },
  {
    icon: "🌐",
    title: "5,000+ Vetted Creators",
    desc: "Every creator in our network is manually vetted for audience quality, engagement authenticity, and brand safety.",
  },
  {
    icon: "🎬",
    title: "Bollywood & OTT Campaigns",
    desc: "Trusted by leading film studios and OTT platforms for high-stakes premiere and content marketing campaigns.",
  },
  {
    icon: "🎵",
    title: "Music & Reels Specialist",
    desc: "India's most experienced agency for hook-step challenges, Reels amplification, and music chart strategies.",
  },
];

export default function Rankings() {
  return (
    <section className="py-12 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,oklch(0.35_0.25_265/0.12),transparent)]" />
      <div className="max-w-6xl mx-auto px-4 md:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-xs font-bold tracking-widest uppercase text-primary"
        >
          Why Influexa
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black mb-3 text-balance"
        >
          What Sets Us Apart
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground mb-12 max-w-xl"
        >
          From creator vetting to campaign analytics, here's why India's most ambitious brands choose Influexa.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recognitions.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="flex gap-4 p-5 rounded-xl border border-border/50 bg-card/40 hover:bg-card/60 transition-colors group"
            >
              <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 flex items-center justify-center text-xl">
                {r.icon}
              </div>
              <div>
                <div className="font-bold text-sm text-foreground mb-1">{r.title}</div>
                <div className="text-xs text-muted-foreground leading-relaxed">{r.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 p-6 rounded-2xl border border-primary/30 bg-primary/5 text-center"
        >
          <Award className="w-6 h-6 text-primary mx-auto mb-3" />
          <p className="text-sm font-semibold text-foreground">
            Join the agency that brands and creators trust the most.
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Influexa Entertainment — Redefining Influence in India.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
