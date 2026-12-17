"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { teeraConfig } from "@/config/teera";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-[#182D29] py-20 sm:py-28 lg:py-32 text-[#F5F0E6]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#D8C7A3]/20 pb-10 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#D8C7A3]">
              {teeraConfig.experience.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#F5F0E6]">
              {teeraConfig.experience.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#F5F0E6]/75">
            {teeraConfig.experience.subheading}
          </p>
        </motion.div>

        {/* Four Distinct Experience Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {teeraConfig.experience.pillars.map((pillar, index) => (
            <motion.article
              key={pillar.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.75,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-[#D8C7A3]/20 bg-[#122320]">
                <Image
                  src={pillar.image}
                  alt={pillar.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#182D29]/60 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40" />
                <div className="absolute top-4 left-4 rounded-sm bg-[#182D29]/85 px-3 py-1 text-[11px] font-medium tracking-[0.2em] text-[#D8C7A3] backdrop-blur-xs">
                  {pillar.number}
                </div>
              </div>

              <div className="mt-5 flex-1">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#B77C53]">
                  {pillar.subtitle}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-normal text-[#F5F0E6]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F5F0E6]/75">
                  {pillar.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
