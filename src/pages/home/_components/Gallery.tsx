import { motion } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { mediaGalleryApi } from "@/lib/api/mediaGallery";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { onImageError } from "@/lib/placeholderImages";

const FALLBACK_IMAGES = [
  {
    id: "f1",
    url: "https://images.unsplash.com/photo-1705147651064-36aedc005020?w=600&q=80",
    label: "Content Creation at Its Finest",
    sub: "Empowering creators to tell authentic stories",
  },
  {
    id: "f2",
    url: "https://images.unsplash.com/photo-1675586071314-848e1c77d8b5?w=600&q=80",
    label: "Cinematic Campaigns",
    sub: "Making every moment unforgettable",
  },
  {
    id: "f3",
    url: "https://images.unsplash.com/photo-1759568558557-72e79f7c86e4?w=600&q=80",
    label: "Brand Storytelling",
    sub: "Authentic voices for authentic brands",
  },
];

export default function Gallery() {
  const { data: allMedia } = useQuery({ queryKey: ["mediaGallery", "list"], queryFn: mediaGalleryApi.list });
  const media = allMedia?.filter((m) => m.mediaType === "image");

  const images =
    media && media.length > 0
      ? media.slice(0, 3).map((m) => ({
          id: m._id,
          url: m.thumbnailUrl ?? m.url,
          label: m.title ?? m.campaign ?? "Our World",
          sub: m.campaign ?? "",
        }))
      : FALLBACK_IMAGES;

  const isLoading = media === undefined;

  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-xs font-bold tracking-widest uppercase text-primary"
        >
          Our World
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black mb-12 text-balance"
        >
          Life at Influexa
        </motion.h2>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[4/3] rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {images.map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative rounded-2xl overflow-hidden aspect-[4/3] group cursor-pointer"
              >
                <img
                  src={img.url}
                  onError={onImageError("workplace", img.id)}
                  alt={img.label}
                  width={800}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="text-sm font-bold text-white">{img.label}</div>
                  {img.sub && <div className="text-xs text-white/70 mt-0.5">{img.sub}</div>}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
