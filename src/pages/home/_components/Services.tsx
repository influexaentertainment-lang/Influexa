import { motion } from "motion/react";
import { Film, Music, Globe, Star } from "lucide-react";

const services = [
  {
    icon: Film,
    title: "Movie Digital Promotion",
    desc: "Viral buzz engineering and premiere marketing that turns releases into cultural moments. From teasers to trending, we make films impossible to ignore.",
    tags: ["Premiere Buzz", "Trailer Drops", "Trending Campaigns"],
    gradient: "from-primary/20 to-transparent",
  },
  {
    icon: Music,
    title: "Song & Music Launches",
    desc: "Hook-step challenges, Spotify/YouTube growth strategies, and reel amplification that puts your track on every feed across India.",
    tags: ["Hook-Step Challenges", "Reels Amplification", "Chart Strategy"],
    gradient: "from-accent/20 to-transparent",
  },
  {
    icon: Globe,
    title: "Regional Branding",
    desc: "Specialized influencer databases for Marathi, Punjabi, and South Indian markets. Authentic regional voices for maximum cultural resonance.",
    tags: ["Marathi", "Punjabi", "South India"],
    gradient: "from-[oklch(0.7_0.2_320/0.2)] to-transparent",
  },
  {
    icon: Star,
    title: "PR & Artist Branding",
    desc: "Managing digital presence for celebrities and creators. ORM, media strategy, brand partnerships, and long-term narrative building.",
    tags: ["Celebrity PR", "ORM", "Brand Deals"],
    gradient: "from-primary/15 to-transparent",
  },
];

export default function Services() {
  return (
    <section className="py-12" id="services">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-xs font-bold tracking-widest uppercase text-primary"
        >
          What We Do
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black mb-12 text-balance"
        >
          Services Built for the Digital Era
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative p-8 rounded-2xl border border-border/50 bg-gradient-to-br ${s.gradient} bg-card/40 overflow-hidden group hover:border-primary/30 transition-all`}
            >
              <div className="w-12 h-12 rounded-xl border border-primary/30 bg-primary/10 flex items-center justify-center mb-5">
                <s.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-black mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{s.desc}</p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 border border-primary/20 text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
