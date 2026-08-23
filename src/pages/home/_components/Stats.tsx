import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const stats: { end: number; suffix: string; label: string; sub: string; prefix?: string; tiers?: string[] }[] = [
  {
    end: 25,
    suffix: "K+",
    label: "Vetted Creators",
    sub: "Verified across all platforms",
    tiers: ["Tier 1", "Tier 2", "Tier 3"],
  },
  { end: 50, suffix: "M+", label: "Monthly Reach", sub: "Instagram & YouTube" },
  { end: 500, suffix: "+", label: "Campaigns Executed", sub: "High-converting results" },
  { end: 12, suffix: "× Avg ROI", label: "Return on Ad Spend", sub: "For brand partners" },
];

function CountUp({ end, suffix, prefix }: { end: number; suffix: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = end / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div
      ref={ref}
      className="text-3xl md:text-4xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-1 tabular-nums"
    >
      {prefix ?? ""}
      {count.toLocaleString("en-IN")}
      {suffix}
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-10 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_100%_at_50%_50%,oklch(0.4_0.28_300/0.08),transparent)]" />
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-5 rounded-2xl border border-border/50 bg-card/60 backdrop-blur-sm text-center group"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CountUp end={stat.end} suffix={stat.suffix} prefix={stat.prefix} />
              <div className="text-sm font-bold text-foreground leading-tight">{stat.label}</div>
              <div className="text-xs text-muted-foreground mt-1 leading-snug">{stat.sub}</div>

              {/* Tier badges — only shown for the Vetted Creators stat */}
              {stat.tiers && (
                <div className="flex flex-wrap justify-center gap-1 mt-2">
                  {stat.tiers.map((tier) => (
                    <span
                      key={tier}
                      className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 leading-none"
                    >
                      {tier}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
