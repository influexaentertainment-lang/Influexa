import { motion } from "motion/react";
import { Users, Star, TrendingUp, BarChart3, Music2, Video } from "lucide-react";

const aboutServices = [
  { icon: Users, title: "Brand Collaborations", desc: "Strategic matchmaking between premium brands and niche influencers to ensure high-resonance partnerships." },
  { icon: Star, title: "Creator Management", desc: "Exclusive management for India's top-tier celebrities and creators, bridging the gap with global brand opportunities." },
  { icon: TrendingUp, title: "Social Media Growth", desc: "Data-driven strategies to hack growth, increase engagement rates, and build a loyal digital community." },
  { icon: BarChart3, title: "Data & Metrics", desc: "Comprehensive ROI tracking and deep-dive audience analytics to maximize your marketing spend efficiency." },
  { icon: Music2, title: "Song Promotions", desc: "Amplifying music tracks and albums through targeted influencer collaborations and social media trends." },
  { icon: Video, title: "Video Brand Promotions", desc: "Creating and distributing high-impact branded video campaigns with top influencers on Instagram and YouTube." },
];

export default function About() {
  return (
    <section className="py-12" id="about">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-xs font-bold tracking-widest uppercase text-primary mb-4">
              Who We Are
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-balance leading-tight">
              Redefining Influence in the Digital Era
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Influexa Entertainment Pvt Ltd helps brands grow through strategic influencer collaborations, content marketing, and performance-driven campaigns across India. We bridge the gap between visionary brands and India's most resonant creators, turning social interactions into measurable business results.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our approach is data-driven, creative-first, and rooted in the evolving cultural landscape of Noida and beyond.
            </p>
            <div className="p-4 rounded-xl border border-border/50 bg-secondary/50 text-sm text-muted-foreground">
              Headquartered at <span className="text-foreground font-semibold">Plot No 20, Block H-1/A, Sector-63, Noida</span> — serving brands Pan-India.
            </div>
          </motion.div>

          {/* Right: service grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aboutServices.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-5 rounded-xl border border-border/50 bg-card/50 hover:bg-card/80 transition-colors group"
              >
                <s.icon className="w-5 h-5 text-primary mb-3" />
                <div className="font-bold text-sm mb-1">{s.title}</div>
                <div className="text-xs text-muted-foreground leading-relaxed">{s.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
