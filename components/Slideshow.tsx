"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY } from "@/lib/gallery";

const SLIDES = GALLERY;
const INTERVAL = 5000;

export default function Slideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: number) =>
      setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length),
    [],
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), INTERVAL);
    return () => clearInterval(id);
  }, [paused, go]);

  const slide = SLIDES[index];

  return (
    <div
      className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-navy/10 bg-navy-900 shadow-card sm:aspect-[16/9]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Crossfading slides (absolute layers — no popLayout, React 19 safe) */}
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.src}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {/* Blurred backdrop fills the frame so portrait photos aren't cropped */}
          <Image
            src={slide.src}
            alt=""
            aria-hidden
            fill
            priority={index === 0}
            className="scale-110 object-cover opacity-40 blur-xl"
            sizes="(max-width: 1024px) 100vw, 1100px"
          />
          {/* Main photo, fully visible */}
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            className="object-contain"
            sizes="(max-width: 1024px) 100vw, 1100px"
          />
        </motion.div>
      </AnimatePresence>

      {/* Caption gradient + chip */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/15 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
        <span className="inline-flex rounded-full bg-flame-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-flame">
          {slide.category}
        </span>
        <p className="mt-2 max-w-md text-sm font-medium text-white sm:text-base">
          {slide.alt}
        </p>
      </div>

      {/* Arrows */}
      <button
        onClick={() => go(-1)}
        aria-label="Previous photo"
        className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-navy opacity-0 shadow-card backdrop-blur transition hover:bg-white focus-visible:opacity-100 group-hover:opacity-100 sm:left-5"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={() => go(1)}
        aria-label="Next photo"
        className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-navy opacity-0 shadow-card backdrop-blur transition hover:bg-white focus-visible:opacity-100 group-hover:opacity-100 sm:right-5"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 sm:bottom-7">
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            onClick={() => setIndex(i)}
            aria-label={`Go to photo ${i + 1}`}
            aria-current={i === index}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-6 bg-flame-500" : "w-2 bg-white/70 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
