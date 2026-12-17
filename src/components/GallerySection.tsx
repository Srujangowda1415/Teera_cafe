"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { teeraConfig } from "@/config/teera";

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const images = teeraConfig.gallery.images;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const selectedImage =
    selectedIndex !== null ? images[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-[#EFE8DA] py-20 sm:py-28 lg:py-32 border-t border-[#D8C7A3]/50"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#9B7652]">
              {teeraConfig.gallery.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#182D29]">
              {teeraConfig.gallery.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#182D29]/75">
            {teeraConfig.gallery.subheading}
          </p>
        </motion.div>

        {/* Editorial Asymmetric Grid */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-12 md:auto-rows-[210px]">
          {images.map((img, idx) => {
            const spanClasses =
              img.span === "tall"
                ? "col-span-1 aspect-[3/4] md:aspect-auto md:col-span-4 md:row-span-2"
                : img.span === "wide"
                ? "col-span-2 aspect-[16/10] md:aspect-auto md:col-span-8 md:row-span-1"
                : "col-span-1 aspect-square md:aspect-auto md:col-span-4 md:row-span-1";

            return (
              <motion.button
                key={img.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.7,
                  delay: (idx % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative overflow-hidden bg-[#182D29] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#182D29] ${spanClasses}`}
                aria-label={`View gallery image: ${img.caption}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#182D29]/80 via-transparent to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-3.5 sm:p-5 text-[#F5F0E6] sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all duration-300">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#D8C7A3]">
                      {img.tag}
                    </span>
                    <span className="mt-0.5 block font-serif text-base sm:text-lg leading-tight">
                      {img.caption}
                    </span>
                  </div>
                  <Expand className="hidden sm:block h-4 w-4 shrink-0 text-[#D8C7A3]" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#101E1B]/95 p-4 sm:p-8 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D8C7A3]/30 bg-[#182D29]/80 text-[#F5F0E6] hover:bg-[#B77C53] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D8C7A3]/30 bg-[#182D29]/80 text-[#F5F0E6] hover:bg-[#B77C53] transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D8C7A3]/30 bg-[#182D29]/80 text-[#F5F0E6] hover:bg-[#B77C53] transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={selectedImage.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[85vh] w-full max-w-3xl flex-col items-center"
            >
              <div className="relative h-[65vh] w-full overflow-hidden border border-[#D8C7A3]/20 bg-[#182D29]">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-4 flex w-full items-center justify-between text-[#F5F0E6]">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#D8C7A3]">
                    {selectedImage.tag}
                    {selectedImage.isStockReference
                      ? " · Illustrative Reference"
                      : ""}
                  </span>
                  <p className="font-serif text-xl sm:text-2xl">
                    {selectedImage.caption}
                  </p>
                </div>
                <span className="text-xs tracking-[0.2em] text-[#D8C7A3]/70">
                  {(selectedIndex ?? 0) + 1} / {images.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
