import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import SectionReveal from "../ui/SectionReveal";
import Divider from "../ui/Divider";
import type { GalleryImage } from "../../types/invitation";

interface GalleryProps {
  images: GalleryImage[];
}

export default function Gallery({ images }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="px-6 py-20 text-center">
      <SectionReveal className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-[0.4em] text-gold-dark">Memories</p>
        <h2 className="mt-3 font-serif text-3xl italic text-ink sm:text-4xl">Our Gallery</h2>
        <div className="mt-4 flex justify-center">
          <Divider />
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {images.map((image, i) => (
            <button
              key={image.src + i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className="group aspect-square overflow-hidden rounded-lg border border-beige-dark/40"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </button>
          ))}
        </div>
      </SectionReveal>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
          >
            <motion.img
              key={images[activeIndex].src}
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="max-h-[80vh] max-w-full rounded-lg shadow-2xl"
            />
            <button
              type="button"
              aria-label="Close"
              onClick={() => setActiveIndex(null)}
              className="absolute right-6 top-6 text-2xl text-cream"
            >
              &times;
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
