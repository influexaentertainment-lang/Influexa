import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { onImageError } from "@/lib/placeholderImages";

const tags = [
"Bollywood Promos",
"Hook-Step Challenges",
"Regional Campaigns",
"Celebrity PR",
"YouTube Growth",
"Instagram Reels"];


const slides = [
  {
    url: "https://hercules-cdn.com/file_Ubf2k7qHjfWFwDcursylhkpB",
    label: "Indian Content Creator",
  },
  {
    url: "https://hercules-cdn.com/file_Prbtfgu3dr3UPF2LFQCAUTy4",
    label: "YouTube Creator Studio",
  },
  {
    url: "https://hercules-cdn.com/file_FLrbYo20b80So4oHUbc9rCxL",
    label: "Luxury Brand Campaign",
  },
  {
    url: "https://hercules-cdn.com/file_qcn6WFqK30EeFY6kwozP6THR",
    label: "Mumbai Influencer Lifestyle",
  },
  {
    url: "https://hercules-cdn.com/file_ohJVhXdVpQ0MOLawt1O6dRIf",
    label: "Brand Activation Event",
  },
  {
    url: "https://hercules-cdn.com/file_EM4HZqNS2ITDUxmRta6XKHYw",
    label: "Beauty Influencer",
  },
  {
    url: "https://hercules-cdn.com/file_Tdgqp1MERKmSnIrQcpRYxGUX",
    label: "Fashion Collab Shoot",
  },
  {
    url: "https://hercules-cdn.com/file_BHo2N43DBzD46SHy6E8Sthtr",
    label: "Social Media Analytics",
  },
  {
    url: "https://hercules-cdn.com/file_1I7JpBAuXHZ2HEcoRHSO7OJC",
    label: "Bollywood Brand Endorsement",
  },
  {
    url: "https://hercules-cdn.com/file_iN2onJuPbE7ni61svM93IkEe",
    label: "Creative Agency Team",
  },
];


export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Slideshow Background */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" as const }}
            className="absolute inset-0">
            
            <img
              src={slides[current].url}
              onError={onImageError("workplace", slides[current].label)}
              alt={slides[current].label}
              width={1920}
              height={1080}
              className="w-full h-full object-cover" />
            
          </motion.div>
        </AnimatePresence>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,oklch(0.44_0.16_303.4/0.16),transparent)]" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
          "linear-gradient(oklch(0.44 0.16 303.4 / 0.15) 1px, transparent 1px), linear-gradient(90deg, oklch(0.44 0.16 303.4 / 0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }} />
      

      {/* Slide nav arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-background/50 border border-border/50 backdrop-blur flex items-center justify-center text-foreground hover:bg-primary/30 transition-colors cursor-pointer"
        aria-label="Previous slide">
        
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-background/50 border border-border/50 backdrop-blur flex items-center justify-center text-foreground hover:bg-primary/30 transition-colors cursor-pointer"
        aria-label="Next slide">
        
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide dots */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
        {slides.map((_, i) =>
        <button
          key={i}
          onClick={() => setCurrent(i)}
          className={`rounded-full transition-all cursor-pointer ${
          i === current ?
          "w-6 h-1.5 bg-primary" :
          "w-1.5 h-1.5 bg-white/40 hover:bg-white/70"}`
          }
          aria-label={`Slide ${i + 1}`} />

        )}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 text-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6">
          
          



          
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-5">
          
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          25,000+ Verified Creators · Pan-India
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-balance leading-[0.95] mb-4">
          
          Where{" "}
          <span className="bg-gradient-to-r from-primary via-[oklch(0.7_0.28_320)] to-accent bg-clip-text text-transparent">
            Influence
          </span>
          <br />
          Meets{" "}
          <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            Entertainment
          </span>
        </motion.h1>

        {/* Full name */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-sm font-bold tracking-[0.3em] uppercase text-primary/80 mb-4">
          
          Influexa Entertainment
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-8 text-balance">
          
          Bridging visionary brands with India's most resonant creators.
          Data-driven campaigns. Creative-first results.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          
          <button
            onClick={() => {
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-base hover:opacity-90 transition-all hover:scale-105 cursor-pointer shadow-[0_8px_30px_oklch(0.44_0.16_303.4/0.35)]">
            
            Start a Campaign
          </button>
          <button
            onClick={() => {
              document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-4 rounded-xl border border-border bg-secondary/50 text-foreground font-bold text-base hover:bg-secondary transition-all cursor-pointer">
            
            View Our Work
          </button>
        </motion.div>

        {/* Tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap gap-2 justify-center">
          
          {tags.map((tag) =>
          <span
            key={tag}
            className="px-3 py-1.5 text-xs font-semibold rounded-full bg-secondary/80 text-muted-foreground border border-border/50">
            
              {tag}
            </span>
          )}
        </motion.div>
      </div>

      {/* Slide label */}
      <div className="absolute bottom-28 right-6 z-20">
        <AnimatePresence mode="wait">
          <motion.span
            key={current}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.4 }}
            className="text-xs text-white/50 font-medium tracking-widest uppercase">
            
            {slides[current].label}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>);

}