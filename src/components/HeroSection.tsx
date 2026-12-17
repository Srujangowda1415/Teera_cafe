"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { teeraConfig } from "@/config/teera";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Subtle parallax for desktop only (applied to md+ wrapper)
  const desktopParallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#182D29] text-[#F5F0E6]"
    >
      {/* Mobile Portrait Background (stable, no heavy parallax) */}
      <div className="absolute inset-0 md:hidden">
        <Image
          src={teeraConfig.hero.mobileImage}
          alt={teeraConfig.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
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
          className="object-cover object-center"
        />
      </motion.div>

      {/* Atmospheric Warm Overlay — preserves lake & sunset glow while keeping text crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#182D29]/90 via-[#182D29]/35 to-[#182D29]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#182D29]/65 via-transparent to-transparent hidden md:block"
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 inline-flex items-center gap-3 text-[11px] sm:text-xs font-medium uppercase tracking-[0.26em] text-[#D8C7A3]"
          >
            <span className="h-px w-6 bg-[#B77C53]" aria-hidden="true" />
            {teeraConfig.brand.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[2.65rem] leading-[1.06] sm:text-6xl lg:text-[4.5rem] font-normal tracking-[-0.01em] text-[#F5F0E6]"
          >
            {teeraConfig.brand.heroHeading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-[#F5F0E6]/85"
          >
            {teeraConfig.brand.heroSubheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col sm:flex-row gap-3.5 sm:gap-4"
          >
            <a
              href={teeraConfig.hero.primaryCta.href}
              className="inline-flex min-h-[50px] items-center justify-center bg-[#B77C53] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F0E6] transition-all duration-300 hover:bg-[#9B7652] active:scale-[0.99]"
            >
              {teeraConfig.hero.primaryCta.label}
            </a>
            <a
              href={teeraConfig.hero.secondaryCta.href}
              className="inline-flex min-h-[50px] items-center justify-center border border-[#D8C7A3]/60 bg-[#182D29]/45 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F0E6] backdrop-blur-[2px] transition-all duration-300 hover:border-[#F5F0E6] hover:bg-[#182D29]/75 active:scale-[0.99]"
            >
              {teeraConfig.hero.secondaryCta.label}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Subtle Animated Scroll Indicator */}
      <motion.a
        href="#story"
        aria-label="Scroll to Our Story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.8 }}
        className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 lg:right-12 z-10 flex flex-col items-center gap-2 text-[#D8C7A3]/80 hover:text-[#F5F0E6] transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.24em] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
