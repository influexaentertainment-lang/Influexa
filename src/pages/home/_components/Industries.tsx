import { motion } from "motion/react";
import { Film, Music, ShoppingBag, Dumbbell, Utensils, Laptop, Heart, GraduationCap, Home, Car } from "lucide-react";

const INDUSTRIES = [
  { icon: Film,        label: "Movie & OTT",       desc: "Premiere launches, trailer drops & content marketing for films and streaming" },
  { icon: Music,       label: "Music & Reels",      desc: "Hook-step challenges, lyric videos, and chart strategies for artists" },
  { icon: ShoppingBag, label: "Fashion & Beauty",   desc: "D2C beauty brands, skincare launches, and fashion lookbooks" },
  { icon: Utensils,    label: "Food & Beverages",   desc: "Product launches, restaurant chains, and FMCG brands across India" },
  { icon: Dumbbell,    label: "Fitness & Health",   desc: "Supplements, fitness equipment, wellness apps, and health products" },
  { icon: Laptop,      label: "Tech & Electronics", desc: "Mobile phones, gadgets, apps, and consumer electronics" },
  { icon: Heart,       label: "Personal Care",      desc: "Grooming, hygiene, and lifestyle brands targeting mass and premium segments" },
  { icon: GraduationCap, label: "EdTech",           desc: "Online courses, upskilling platforms, and education brands" },
  { icon: Home,        label: "Home & Living",      desc: "Furniture, appliances, and home décor brands" },
  { icon: Car,         label: "Auto & EV",          desc: "Test drives, launches, and EV brand awareness campaigns" },
];

export default function Industries() {
  return (
    <section className="py-16 relative" id="industries">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,oklch(0.35_0.25_280/0.1),transparent)]" />
      <div className="max-w-6xl mx-auto px-4 md:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-xs font-bold tracking-widest uppercase text-primary"
        >
          Verticals We Dominate
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black mb-3 text-balance"
        >
          Industries We Serve
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-muted-foreground mb-12 max-w-xl"
        >
          From Bollywood blockbusters to D2C beauty brands — we've run campaigns across every major industry in India.
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {INDUSTRIES.map((ind, i) => (
            <motion.div
              key={ind.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group p-4 rounded-2xl border border-border/50 bg-card/40 hover:bg-card/70 hover:border-primary/30 transition-all cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <ind.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="text-sm font-bold text-foreground mb-1">{ind.label}</div>
              <div className="text-[11px] text-muted-foreground leading-relaxed hidden md:block">{ind.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
