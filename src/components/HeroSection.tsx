"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { teeraConfig } from "@/config/teera";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Subtle parallax for desktop only
  const desktopParallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#182D29] text-[#F5F0E6]"
    >
      {/* Mobile Portrait Background — natural lakeside terrace framing */}
      <div className="absolute inset-0 md:hidden">
        <Image
          src={teeraConfig.hero.mobileImage}
          alt={teeraConfig.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_center] brightness-[0.95] contrast-[1.03]"
        />
      </div>

      {/* Desktop Landscape Background with Subtle Parallax */}
      <motion.div
        style={{ y: desktopParallaxY }}
        className="absolute inset-0 hidden md:block scale-105 will-change-transform"
      >
        <Image
          src={teeraConfig.hero.desktopImage}
          alt={teeraConfig.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.95] contrast-[1.03]"
        />
      </motion.div>

      {/* Natural, localized scrims for crisp readability without muddying the photograph */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/50 via-black/15 to-transparent hidden md:block"
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.26em] text-[#D8C7A3] drop-shadow-xs"
          >
            {teeraConfig.brand.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[2.6rem] leading-[1.06] sm:text-6xl lg:text-[4.5rem] font-normal tracking-[-0.01em] text-[#F5F0E6] drop-shadow-sm"
          >
            {teeraConfig.brand.heroHeading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-lg text-base sm:text-lg leading-relaxed text-[#F5F0E6]/90 drop-shadow-xs"
          >
            {teeraConfig.brand.heroSubheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col sm:flex-row gap-3.5 sm:gap-4"
          >
            <a
              href={teeraConfig.hero.primaryCta.href}
              className="inline-flex min-h-[50px] items-center justify-center bg-[#B77C53] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F0E6] shadow-md transition-all duration-300 hover:bg-[#9B7652] active:scale-[0.99]"
            >
              {teeraConfig.hero.primaryCta.label}
            </a>
            <a
              href={teeraConfig.hero.secondaryCta.href}
              className="inline-flex min-h-[50px] items-center justify-center border border-[#F5F0E6]/65 bg-black/25 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F0E6] backdrop-blur-[2px] transition-all duration-300 hover:border-[#F5F0E6] hover:bg-black/45 active:scale-[0.99]"
            >
              {teeraConfig.hero.secondaryCta.label}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.a
        href="#story"
        aria-label="Scroll to Our Story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.7 }}
        className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 lg:right-12 z-10 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#F5F0E6]/80 hover:text-[#D8C7A3] transition-colors"
      >
        <span className="hidden sm:inline">Scroll</span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
