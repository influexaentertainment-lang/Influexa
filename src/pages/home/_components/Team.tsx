import { motion } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { teamApi } from "@/lib/api/team.ts";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { ExternalLink } from "lucide-react";

const gradients = [
  "from-violet-500 to-purple-600",
  "from-blue-500 to-indigo-500",
  "from-pink-500 to-rose-500",
  "from-emerald-500 to-teal-400",
];

export default function Team() {
  const { data: members } = useQuery({ queryKey: ["team", "list"], queryFn: teamApi.list });

  // Don't render section if there are no team members at all (section is optional)
  if (members !== undefined && members.length === 0) return null;

  return (
    <section className="py-16" id="team">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-xs font-bold tracking-widest uppercase text-primary"
        >
          The People Behind Influexa
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black mb-3 text-balance"
        >
          Meet the Team
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-muted-foreground mb-12 max-w-lg"
        >
          Experienced strategists, creators, and marketers who live and breathe influencer culture.
        </motion.p>

        {members === undefined ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {members.map((m, i) => {
              const initials = m.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
              const gradient = gradients[i % gradients.length];
              return (
                <motion.div
                  key={m._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group text-center"
                >
                  <div className="relative mb-4">
                    {m.photo ? (
                      <img
                        src={m.photo}
                        alt={m.name}
                        width={400}
                        height={400}
                        className="w-full aspect-square object-cover rounded-2xl border border-border/40 group-hover:border-primary/40 transition-colors"
                      />
                    ) : (
                      <div className={`w-full aspect-square rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-black text-3xl border border-border/20 group-hover:border-primary/30 transition-colors`}>
                        {initials}
                      </div>
                    )}
                    {m.linkedin && (
                      <a
                        href={m.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-background/80 backdrop-blur border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  <div className="font-bold text-foreground text-sm">{m.name}</div>
                  <div className="text-xs text-primary font-semibold mt-0.5">{m.designation}</div>
                  {m.bio && (
                    <div className="text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-2">{m.bio}</div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
