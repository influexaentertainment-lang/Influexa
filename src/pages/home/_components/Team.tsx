import { motion } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { teamApi, type TeamMember } from "@/lib/api/team";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { ExternalLink } from "lucide-react";
import { onImageError, pickPlaceholder } from "@/lib/placeholderImages";

// Shown only when the database has no active team members yet
const FALLBACK_TEAM: TeamMember[] = [
  { _id: "f1", _creationTime: 0, name: "Aditi Sharma", designation: "Founder & CEO", photo: pickPlaceholder("people", "f1"), bio: "10+ years scaling influencer-led growth for D2C and entertainment brands." },
  { _id: "f2", _creationTime: 0, name: "Rohan Mehta", designation: "Head of Strategy", photo: pickPlaceholder("people", "f2"), bio: "Turns campaign briefs into data-backed creator strategy." },
  { _id: "f3", _creationTime: 0, name: "Priya Nair", designation: "Creative Director", photo: pickPlaceholder("people", "f3"), bio: "Leads brand storytelling across every campaign we ship." },
  { _id: "f4", _creationTime: 0, name: "Karan Verma", designation: "Talent Partnerships Lead", photo: pickPlaceholder("people", "f4"), bio: "Manages relationships across our 25,000+ creator network." },
];

export default function Team() {
  const { data: members } = useQuery({ queryKey: ["team", "list"], queryFn: teamApi.list });
  const displayMembers = members && members.length > 0 ? members : FALLBACK_TEAM;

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
            {displayMembers.map((m, i) => {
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
                    <img
                      src={m.photo || pickPlaceholder("people", m._id)}
                      onError={onImageError("people", m._id)}
                      alt={m.name}
                      width={400}
                      height={400}
                      className="w-full aspect-square object-cover rounded-2xl border border-border/40 group-hover:border-primary/40 transition-colors"
                    />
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
