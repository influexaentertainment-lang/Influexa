import { motion } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { clientLogosApi } from "@/lib/api/clientLogos";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { onImageError, pickPlaceholder } from "@/lib/placeholderImages";

// Static fallback brand list — shown when no CMS logos are added yet
const FALLBACK_BRANDS = [
  { name: "Realme",         logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Realme_logo.svg/320px-Realme_logo.svg.png" },
  { name: "Sony MAX",       logo: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c7/Sony_MAX_logo.svg/320px-Sony_MAX_logo.svg.png" },
  { name: "Flipkart",       logo: "https://upload.wikimedia.org/wikipedia/en/thumb/7/74/Flipkart_logo.svg/320px-Flipkart_logo.svg.png" },
  { name: "Mamaearth",      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Mamaearth_logo.svg/320px-Mamaearth_logo.svg.png" },
  { name: "Nykaa",          logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Nykaa_logo.svg/320px-Nykaa_logo.svg.png" },
  { name: "boAt",           logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/BoAt_Logo.png/320px-BoAt_Logo.png" },
  { name: "WOW Skin Science", logo: "" },
  { name: "Sugar Cosmetics", logo: "" },
  { name: "Lenskart",       logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Lenskart_Logo.png/320px-Lenskart_Logo.png" },
  { name: "Meesho",         logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Meesho_logo.svg/320px-Meesho_logo.svg.png" },
  { name: "Noise",          logo: "" },
  { name: "Plum Goodness",  logo: "" },
  { name: "mCaffeine",      logo: "" },
  { name: "Vedvan",         logo: "" },
  { name: "Shaktibhog",     logo: "" },
];

// `id` is only set for CMS-sourced brands (real admin-managed entries, where
// a missing/broken logo should fall back to a generic placeholder). The
// static FALLBACK_BRANDS above name real, identifiable companies — showing
// a random placeholder image as e.g. "Flipkart's logo" would be misleading,
// so those keep their original hide-on-error / text-only behavior instead.
type BrandItem = { id?: string; name: string; logo?: string };

function BrandTile({ brand }: { brand: BrandItem }) {
  const isDynamic = brand.id !== undefined;
  const src = isDynamic ? brand.logo || pickPlaceholder("brandmark", brand.id!) : brand.logo;

  return (
    <div className="flex items-center gap-3 px-5 py-3 rounded-xl border border-border/50 bg-card/60 shrink-0 mx-2 min-w-[140px] hover:border-primary/30 transition-colors">
      {src ? (
        <img
          src={src}
          alt={brand.name}
          width={90}
          height={28}
          className="h-7 w-auto object-contain max-w-[90px]"
          onError={
            isDynamic
              ? onImageError("brandmark", brand.id!)
              : (e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }
          }
        />
      ) : null}
      <span className="text-sm font-semibold text-foreground whitespace-nowrap">
        {brand.name}
      </span>
    </div>
  );
}

export default function Partners() {
  const { data: cmsLogos } = useQuery({ queryKey: ["clientLogos", "list"], queryFn: clientLogosApi.list });

  // Use CMS logos if available, otherwise fallback to static list
  const brands: BrandItem[] =
    cmsLogos === undefined
      ? []  // loading
      : cmsLogos.length > 0
        ? cmsLogos.map((l) => ({ id: l._id, name: l.brandName, logo: l.logoUrl ?? undefined }))
        : FALLBACK_BRANDS;

  const doubled = [...brands, ...brands];

  return (
    <section className="py-12" id="partners">
      <div className="max-w-6xl mx-auto px-4 md:px-8 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-bold tracking-widest uppercase text-primary mb-4"
        >
          Our Partners
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black text-balance"
        >
          Brands That Trust Us
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-muted-foreground mt-3 max-w-xl"
        >
          From FMCG giants to D2C beauty disruptors — India's most ambitious brands choose Influexa to amplify their reach.
        </motion.p>
      </div>

      {/* Marquee */}
      {cmsLogos === undefined ? (
        <div className="flex gap-3 px-8 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-36 rounded-xl shrink-0" />
          ))}
        </div>
      ) : (
        <div className="overflow-hidden">
          <div className="flex animate-marquee-left mb-4">
            {doubled.slice(0, Math.ceil(doubled.length / 2) + doubled.slice(0, Math.ceil(doubled.length / 2)).length).map((b, i) => (
              <BrandTile key={`r1-${i}`} brand={b} />
            ))}
          </div>
          <div className="flex animate-marquee-right">
            {doubled.map((b, i) => (
              <BrandTile key={`r2-${i}`} brand={b} />
            ))}
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 md:px-8 mt-8 text-center">
        <span className="text-xs text-muted-foreground font-semibold">
          500+ brand partnerships across India
        </span>
      </div>
    </section>
  );
}
