import { motion } from "motion/react";
import { useState, useRef, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { influencersApi } from "@/lib/api/influencers.ts";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { BadgeCheck, MapPin, TrendingUp, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

const NICHES = [
  "All",
  "Fashion & Style",
  "Beauty & Makeup",
  "Fitness & Health",
  "Food & Cooking",
  "Travel & Adventure",
  "Tech & Gadgets",
  "Gaming",
  "Comedy & Entertainment",
  "Education & Learning",
  "Finance & Business",
  "Music & Dance",
  "Art & Photography",
  "Automobile & Bikes",
  "Parenting & Family",
  "Motivation & Spirituality",
  "Vlogging & Daily Life",
  "Movies & Reviews",
  "Sports & Cricket",
  "DIY & Crafts",
  "Real Estate & Property",
];

const gradients = [
  "from-violet-500 to-purple-600",
  "from-pink-500 to-rose-600",
  "from-blue-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-orange-500 to-amber-600",
  "from-cyan-500 to-blue-600",
];

export default function CreatorCorner() {
  const [activeNiche, setActiveNiche] = useState("all");
  const scrollRef = useRef<HTMLDivElement>(null);
  const nicheScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const { data: creators } = useQuery({
    queryKey: ["influencers", "creatorCorner", activeNiche],
    queryFn: () =>
      influencersApi.listCreatorCorner({
        niche: activeNiche !== "all" ? activeNiche : undefined,
      }),
  });

  const hasCreators = creators !== undefined && creators.length > 0;

  // Auto-scroll effect for the carousel
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const autoScrollInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  function updateScrollButtons() {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  }

  function scrollCarousel(direction: "left" | "right") {
    if (!scrollRef.current) return;
    setIsAutoScrolling(false);
    const scrollAmount = 320;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  }

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollButtons);
    updateScrollButtons();
    return () => el.removeEventListener("scroll", updateScrollButtons);
  }, [creators]);

  // Auto-scroll logic
  useEffect(() => {
    if (!isAutoScrolling || !hasCreators) return;
    autoScrollInterval.current = setInterval(() => {
      if (!scrollRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      if (scrollLeft >= scrollWidth - clientWidth - 10) {
        scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
      }
    }, 3000);
    return () => {
      if (autoScrollInterval.current) clearInterval(autoScrollInterval.current);
    };
  }, [isAutoScrolling, hasCreators]);

  // Pause auto-scroll on hover
  function handleMouseEnter() {
    setIsAutoScrolling(false);
  }
  function handleMouseLeave() {
    setIsAutoScrolling(true);
  }

  return (
    <section className="py-20 relative overflow-hidden" id="creator-corner">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,oklch(0.4_0.25_300/0.1),transparent)]" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-3 flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-xs font-bold tracking-widest uppercase text-primary">
            Creator Corner
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black text-balance mb-3"
        >
          Meet Our Top Creators
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-muted-foreground max-w-2xl mb-8 leading-relaxed"
        >
          Handpicked creators who deliver exceptional results across every niche.
          Explore by category to find the perfect match for your brand campaign.
        </motion.p>

        {/* Niche filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mb-8 relative"
        >
          <div
            ref={nicheScrollRef}
            className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {NICHES.map((niche) => {
              const val = niche === "All" ? "all" : niche;
              return (
                <button
                  key={niche}
                  onClick={() => setActiveNiche(val)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap border transition-all cursor-pointer ${
                    activeNiche === val
                      ? "bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/20"
                      : "border-border/50 text-muted-foreground hover:border-primary/40 hover:text-foreground hover:bg-primary/5"
                  }`}
                >
                  {niche}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Carousel */}
        {creators === undefined ? (
          <div className="flex gap-5 overflow-hidden">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-72 w-72 rounded-2xl shrink-0" />
            ))}
          </div>
        ) : !hasCreators ? (
          <div className="py-16 text-center rounded-2xl border border-border/30 bg-card/20">
            <Sparkles className="w-8 h-8 text-primary mx-auto mb-3 opacity-50" />
            <p className="font-semibold text-foreground mb-1">
              No creators in this niche yet
            </p>
            <p className="text-muted-foreground text-sm mb-4">
              Creators are added by admin. Check other niches or come back soon!
            </p>
          </div>
        ) : (
          <div className="relative group">
            {/* Scroll buttons */}
            {canScrollLeft && (
              <button
                onClick={() => scrollCarousel("left")}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background/90 border border-border/60 flex items-center justify-center text-foreground shadow-xl opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-primary hover:text-primary-foreground"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            {canScrollRight && (
              <button
                onClick={() => scrollCarousel("right")}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background/90 border border-border/60 flex items-center justify-center text-foreground shadow-xl opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-primary hover:text-primary-foreground"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            {/* Cards container */}
            <div
              ref={scrollRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="flex gap-5 overflow-x-auto pb-4 scroll-smooth"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {creators.map((creator, i) => {
                const initials = creator.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();
                const gradient = gradients[i % gradients.length];

                return (
                  <motion.div
                    key={creator._id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3) }}
                    className="w-72 shrink-0 rounded-2xl border border-border/50 bg-card/60 backdrop-blur-sm hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 overflow-hidden group/card"
                  >
                    {/* Top accent bar */}
                    <div className={`h-1.5 w-full bg-gradient-to-r ${gradient}`} />

                    <div className="p-5">
                      {/* Avatar + name */}
                      <div className="flex items-center gap-3 mb-4">
                        {creator.profileImage ? (
                          <img
                            src={creator.profileImage}
                            alt={creator.name}
                            width={56}
                            height={56}
                            loading="lazy"
                            className="w-14 h-14 rounded-xl object-cover shrink-0 border-2 border-border/40 group-hover/card:border-primary/40 transition-colors"
                          />
                        ) : (
                          <div
                            className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-black text-base shrink-0`}
                          >
                            {initials}
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-foreground truncate text-sm">
                              {creator.name}
                            </span>
                            <BadgeCheck className="w-4 h-4 text-primary shrink-0" />
                          </div>
                          {creator.niche && (
                            <span className="text-[11px] text-primary/80 font-semibold">
                              {creator.niche}
                            </span>
                          )}
                          {creator.state && (
                            <div className="text-[11px] text-muted-foreground flex items-center gap-0.5 mt-0.5">
                              <MapPin className="w-3 h-3" />
                              {creator.city ? `${creator.city}, ${creator.state}` : creator.state}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Bio snippet */}
                      {creator.bio && (
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
                          {creator.bio}
                        </p>
                      )}

                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        <div className="text-center p-2.5 rounded-xl bg-secondary/50 border border-border/30">
                          <div className="text-sm font-black text-foreground">{creator.followers}</div>
                          <div className="text-[10px] text-muted-foreground">Followers</div>
                        </div>
                        <div className="text-center p-2.5 rounded-xl bg-secondary/50 border border-border/30">
                          <div className="text-sm font-black text-primary flex items-center justify-center gap-0.5">
                            <TrendingUp className="w-3 h-3" />
                            {creator.engagementRate ?? "—"}
                          </div>
                          <div className="text-[10px] text-muted-foreground">Engagement</div>
                        </div>
                      </div>

                      {/* Category + platform tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {creator.category && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-primary">
                            {creator.category}
                          </span>
                        )}
                        {creator.creatorType && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-secondary border border-border/40 text-muted-foreground">
                            {creator.creatorType}
                          </span>
                        )}
                        {creator.platform && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-secondary border border-border/40 text-muted-foreground">
                            {creator.platform}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        {hasCreators && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3 rounded-xl border border-primary/40 text-primary font-bold text-sm hover:bg-primary/10 transition-all cursor-pointer"
            >
              Work With Our Creators →
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
