"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { teeraConfig } from "@/config/teera";

export function BrandStorySection() {
  return (
    <section
      id="story"
      className="relative bg-[#F5F0E6] py-20 sm:py-28 lg:py-36 water-texture"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pr-6"
          >
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#9B7652]">
              <span>{teeraConfig.story.eyebrow}</span>
              <span className="h-px w-8 bg-[#D8C7A3]" aria-hidden="true" />
              <span className="font-kannada text-sm tracking-normal text-[#182D29]/80">
                {teeraConfig.brand.kannadaPhrase}
              </span>
            </div>

            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-normal leading-[1.1] text-[#182D29]">
              {teeraConfig.story.heading}
            </h2>

            {/* Subtle Water Ripple Divider */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 14"
              className="mt-7 h-3.5 w-36 text-[#B77C53]/70"
              fill="none"
            >
              <path
                d="M1 7C18 2 34 12 52 7C70 2 86 12 104 7C122 2 138 12 156 7C165 4.5 172 5.5 179 7"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-7 space-y-5 text-base sm:text-[17px] leading-[1.8] text-[#182D29]/82">
              {teeraConfig.story.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 border-l-2 border-[#B77C53] pl-5">
              <p className="font-serif italic text-xl sm:text-2xl text-[#182D29]">
                &ldquo;{teeraConfig.brand.primaryConcept}&rdquo;
              </p>
              <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-[#9B7652]">
                {teeraConfig.brand.supportingTagline}
              </p>
            </div>
          </motion.div>

          {/* Asymmetrical Lakeside Photography Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none pb-8 sm:pb-12 pr-4 sm:pr-8">
              {/* Primary Lakeside Image */}
              <div className="relative aspect-[4/5] w-[88%] overflow-hidden rounded-lg bg-[#182D29] shadow-lg">
                <Image
                  src={teeraConfig.story.primaryImage.src}
                  alt={teeraConfig.story.primaryImage.alt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              {/* Overlapping Secondary Candlelit Dining Accent */}
              <div className="absolute right-0 bottom-0 w-[48%] aspect-[4/5] overflow-hidden rounded-lg border-4 border-[#F5F0E6] bg-[#182D29] shadow-xl">
                <Image
                  src={teeraConfig.story.secondaryImage.src}
                  alt={teeraConfig.story.secondaryImage.alt}
                  fill
                  sizes="(max-width: 1024px) 45vw, 22vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
              </div>
            </div>
            <p className="mt-3 font-kannada text-xs tracking-wide text-[#9B7652]">
              {teeraConfig.story.caption}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
