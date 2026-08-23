import { motion } from "motion/react";
import { MapPin, Users, TrendingUp, Star } from "lucide-react";

const REGIONS = [
  {
    name: "North India",
    color: "text-violet-400",
    borderColor: "border-violet-500/40",
    bgColor: "bg-violet-500/10",
    states: [
      { name: "Delhi NCR", creators: "3,200+" },
      { name: "Uttar Pradesh", creators: "2,800+" },
      { name: "Punjab", creators: "1,200+" },
      { name: "Haryana", creators: "900+" },
      { name: "Rajasthan", creators: "700+" },
      { name: "Uttarakhand", creators: "400+" },
      { name: "Himachal Pradesh", creators: "300+" },
      { name: "Jammu & Kashmir", creators: "200+" },
    ],
  },
  {
    name: "West India",
    color: "text-orange-400",
    borderColor: "border-orange-500/40",
    bgColor: "bg-orange-500/10",
    states: [
      { name: "Maharashtra", creators: "2,400+" },
      { name: "Gujarat", creators: "1,600+" },
      { name: "Goa", creators: "300+" },
    ],
  },
  {
    name: "South India",
    color: "text-green-400",
    borderColor: "border-green-500/40",
    bgColor: "bg-green-500/10",
    states: [
      { name: "Karnataka", creators: "1,800+" },
      { name: "Tamil Nadu", creators: "1,600+" },
      { name: "Kerala", creators: "1,100+" },
      { name: "Telangana", creators: "900+" },
      { name: "Andhra Pradesh", creators: "700+" },
    ],
  },
  {
    name: "East India",
    color: "text-blue-400",
    borderColor: "border-blue-500/40",
    bgColor: "bg-blue-500/10",
    states: [
      { name: "West Bengal", creators: "1,200+" },
      { name: "Odisha", creators: "500+" },
      { name: "Jharkhand", creators: "350+" },
      { name: "Bihar", creators: "800+" },
    ],
  },
  {
    name: "North East India",
    color: "text-pink-400",
    borderColor: "border-pink-500/40",
    bgColor: "bg-pink-500/10",
    states: [
      { name: "Assam", creators: "400+" },
      { name: "Meghalaya", creators: "150+" },
      { name: "Arunachal Pradesh", creators: "100+" },
      { name: "Nagaland", creators: "100+" },
      { name: "Manipur", creators: "120+" },
      { name: "Mizoram", creators: "100+" },
      { name: "Tripura", creators: "100+" },
      { name: "Sikkim", creators: "80+" },
    ],
  },
];

const LANGUAGES = [
  "Hindi", "English", "Punjabi", "Haryanvi", "Bhojpuri", "Awadhi",
  "Marathi", "Gujarati", "Bengali", "Odia", "Tamil", "Telugu",
  "Kannada", "Malayalam", "Assamese", "Manipuri", "Konkani", "Urdu",
];

const USP_POINTS = [
  { icon: Users,      stat: "25,000+", label: "Verified Creators",    desc: "India's largest vetted creator network across all platforms and regions" },
  { icon: TrendingUp, stat: "18",      label: "Languages Covered",    desc: "Campaign delivery in all major Indian languages and regional dialects" },
  { icon: MapPin,     stat: "28+",     label: "States Covered",       desc: "Pan-India reach from Jammu & Kashmir to Kanyakumari, East to North East" },
  { icon: Star,       stat: "#1",      label: "North India Agency",   desc: "Headquartered in Noida — the heart of India's digital creator economy" },
];

export default function NorthIndia() {
  return (
    <section className="py-16 relative overflow-hidden" id="north-india">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_50%,oklch(0.4_0.28_300/0.12),transparent)]" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_60%_80%_at_80%_50%,oklch(0.35_0.22_260/0.08),transparent)]" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative">
        {/* Top: heading + USPs */}
        <div className="grid md:grid-cols-2 gap-12 items-start mb-14">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 text-xs font-bold tracking-widest uppercase text-primary"
            >
              Pan India Dominance
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-black mb-4 text-balance"
            >
              India's Most Powerful Regional Network
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-muted-foreground mb-8 leading-relaxed"
            >
              We're not just pan-India — we're{" "}
              <span className="text-foreground font-semibold">deeply rooted in every region</span>.
              Our Noida HQ puts us at the epicenter of the Hindi-belt creator economy, while our
              pan-India creator database ensures authentic voices that resonate across every state,
              language, and community.
            </motion.p>

            {/* Language badges */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <div className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-3">18 Languages We Operate In</div>
              <div className="flex flex-wrap gap-1.5">
                {LANGUAGES.map((lang) => (
                  <span
                    key={lang}
                    className="px-2.5 py-1 rounded-lg text-xs font-bold border border-primary/30 bg-primary/10 text-primary"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* USP grid */}
            <div className="grid grid-cols-2 gap-3">
              {USP_POINTS.map((p, i) => (
                <motion.div
                  key={p.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="p-4 rounded-xl border border-border/50 bg-card/40 hover:bg-card/60 transition-colors"
                >
                  <p.icon className="w-4 h-4 text-primary mb-2" />
                  <div className="text-xl font-black text-foreground">{p.stat}</div>
                  <div className="text-xs font-bold text-foreground mb-0.5">{p.label}</div>
                  <div className="text-[11px] text-muted-foreground leading-relaxed hidden sm:block">{p.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: region breakdown */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-4">Creator Coverage by Region</div>
            {REGIONS.map((region) => (
              <div key={region.name} className={`p-4 rounded-xl border ${region.borderColor} ${region.bgColor}`}>
                <div className={`text-xs font-bold tracking-widest uppercase mb-3 ${region.color}`}>{region.name}</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {region.states.map((s) => (
                    <div key={s.name} className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <MapPin className="w-2.5 h-2.5 shrink-0" />
                        {s.name}
                      </span>
                      <span className="font-bold text-foreground">{s.creators}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div className="p-3 rounded-xl border border-border/30 bg-card/20 text-center">
              <div className="text-xs text-muted-foreground">
                All figures represent vetted, active creators with{" "}
                <span className="text-foreground font-semibold">verified audiences</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
