import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { testimonialsApi } from "@/lib/api/testimonials.ts";
import { Skeleton } from "@/components/ui/skeleton.tsx";

const gradients = [
  "from-purple-500 to-pink-500",
  "from-blue-500 to-cyan-400",
  "from-green-500 to-emerald-400",
  "from-orange-500 to-yellow-400",
];

type DisplayTestimonial = {
  id: string;
  text: string;
  name: string;
  role: string;
  gradient: string;
};

export default function Testimonials() {
  const { data: dbTestimonials } = useQuery({ queryKey: ["testimonials", "list"], queryFn: testimonialsApi.list });

  const testimonials: DisplayTestimonial[] | null =
    dbTestimonials === undefined
      ? null
      : dbTestimonials.length > 0
        ? dbTestimonials.map((t, i) => ({
            id: t._id,
            text: t.review ?? t.quote ?? "",
            name: t.clientName ?? t.name ?? "Client",
            role: [t.designation ?? t.role, t.company].filter(Boolean).join(", ") ?? "",
            gradient: t.gradient ?? gradients[i % gradients.length],
          }))
        : [
            {
              id: "f1",
              text: "Influexa redefined our approach to influencer marketing. Their data-driven strategy and quality pool of creators delivered results far beyond our expectations.",
              name: "Brand Partner",
              role: "Client",
              gradient: "from-purple-500 to-pink-500",
            },
          ];

  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-xs font-bold tracking-widest uppercase text-primary"
        >
          Testimonials
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black mb-12 text-balance"
        >
          Trusted by Industry Leaders
        </motion.h2>

        {testimonials === null ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-44 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => {
              const initials = t.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();
              return (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-7 rounded-2xl border border-border/50 bg-card/40 hover:bg-card/70 transition-colors"
                >
                  <Quote className="w-5 h-5 text-primary mb-4 opacity-60" />
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">{t.text}</p>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-black text-xs shrink-0`}>
                      {initials}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
