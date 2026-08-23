import { motion } from "motion/react";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter Plan",
    price: "₹35,000",
    period: "/month",
    features: [
      "5 vetted influencers (Instagram & YouTube)",
      "Campaign strategy & brief creation",
      "Social media tracking dashboard",
      "2 content revisions per creator",
      "End-of-campaign performance report",
    ],
    cta: "Start Your Campaign",
    highlight: false,
  },
  {
    name: "Growth Plan",
    price: "₹85,000",
    period: "/month",
    features: [
      "15 vetted influencers across platforms",
      "Full campaign management & coordination",
      "Weekly performance reports",
      "Dedicated account manager",
      "Audience analytics & engagement breakdown",
      "Priority creator matching",
    ],
    cta: "Get Started",
    highlight: true,
    badge: "Most Popular",
  },
  {
    name: "Premium Plan",
    price: "₹1,70,000+",
    period: "/month",
    features: [
      "30+ influencers incl. macro & mega tier",
      "Dedicated campaign manager",
      "Real-time analytics & ROI tracking",
      "Celebrity & PR campaign support",
      "Regional language campaign execution",
      "Paid amplification strategy included",
    ],
    cta: "Scale for ROI",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section className="py-12" id="pricing">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-xs font-bold tracking-widest uppercase text-primary"
        >
          Pricing
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black mb-3 text-balance"
        >
          Choose Your Campaign Plan
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-muted-foreground mb-12 max-w-xl"
        >
          Scale your brand presence with data-driven strategic influencer packages designed for the Indian market.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative p-8 rounded-2xl border transition-all ${
                p.highlight
                  ? "border-primary bg-primary/5 shadow-[0_0_40px_oklch(0.65_0.28_300/0.2)]"
                  : "border-border/50 bg-card/40 hover:border-primary/30"
              }`}
            >
              {p.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-black rounded-full bg-primary text-primary-foreground whitespace-nowrap">
                  {p.badge}
                </span>
              )}
              <div className="text-sm font-bold text-muted-foreground mb-4">{p.name}</div>
              <div className="mb-6">
                <span className="text-4xl font-black text-foreground">{p.price}</span>
                <span className="text-muted-foreground text-sm">{p.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-foreground">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => {
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`w-full py-3 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                  p.highlight
                    ? "bg-primary text-primary-foreground hover:opacity-90"
                    : "border border-border bg-secondary/50 text-foreground hover:bg-secondary"
                }`}
              >
                {p.cta}
              </button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-muted-foreground mt-8"
        >
          All plans are billed monthly. Custom enterprise packages available — contact us for a tailored quote.
        </motion.p>
      </div>
    </section>
  );
}
