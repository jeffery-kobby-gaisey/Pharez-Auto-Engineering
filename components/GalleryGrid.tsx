"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { GALLERY } from "@/lib/gallery";

const CATEGORIES = [
  "All",
  "Exterior",
  "Service Bays",
  "Showroom",
] as const;

export default function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items =
    filter === "All"
      ? GALLERY
      : GALLERY.filter((g) => g.category === filter);

  const show = (i: number) => setLightbox(i);
  const close = () => setLightbox(null);
  const next = () =>
    setLightbox((i) => (i === null ? i : (i + 1) % items.length));
  const prev = () =>
    setLightbox((i) =>
      i === null ? i : (i - 1 + items.length) % items.length,
    );

  return (
    <>
      <div className="mb-10 flex flex-wrap justify-center gap-2.5">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => {
              setFilter(c);
              setLightbox(null);
            }}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${
              filter === c
                ? "bg-flame-500 text-white shadow-flame"
                : "border border-navy/15 bg-white text-silver hover:border-flame-500/40 hover:text-navy"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        <AnimatePresence>
          {items.map((img, i) => (
            <motion.button
              layout
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              onClick={() => show(i)}
              className="group relative mb-5 block w-full overflow-hidden rounded-2xl border border-navy/10"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={800}
                height={600}
                className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <span className="absolute inset-0 flex items-end bg-black/45 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="flex items-center gap-2 p-4 text-sm font-medium text-white">
                  <ZoomIn className="h-4 w-4" /> {img.category}
                </span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous"
              className="absolute left-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>
            <motion.figure
              key={items[lightbox].src}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative max-h-[85vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={items[lightbox].src}
                alt={items[lightbox].alt}
                width={1400}
                height={1000}
                className="mx-auto h-auto max-h-[80vh] w-auto rounded-xl object-contain"
              />
              <figcaption className="mt-3 text-center text-sm text-white/80">
                {items[lightbox].alt}
              </figcaption>
            </motion.figure>
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next"
              className="absolute right-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
