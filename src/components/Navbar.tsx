"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { teeraConfig } from "@/config/teera";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#182D29]/95 backdrop-blur-md border-b border-[#D8C7A3]/15 py-3.5 shadow-sm"
            : "bg-gradient-to-b from-[#182D29]/70 via-[#182D29]/30 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Logo */}
          <a
            href="#home"
            className="group flex items-baseline gap-2.5 text-[#F5F0E6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C7A3] rounded-sm"
            aria-label={`${teeraConfig.brand.name} Home`}
          >
            <span className="font-serif text-2xl sm:text-[26px] font-medium tracking-[0.22em]">
              {teeraConfig.brand.name}
            </span>
            <span className="font-kannada text-sm text-[#D8C7A3]/90 tracking-normal transition-colors group-hover:text-[#B77C53]">
              {teeraConfig.brand.kannadaName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {teeraConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[12px] xl:text-[13px] uppercase tracking-[0.15em] text-[#F5F0E6]/85 hover:text-[#D8C7A3] transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#reserve"
              className="ml-2 whitespace-nowrap inline-flex items-center justify-center border border-[#D8C7A3]/60 bg-[#B77C53]/90 hover:bg-[#B77C53] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] transition-all duration-300"
            >
              Reserve a Table
            </a>
          </nav>

          {/* Mobile & Tablet Controls */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href="#reserve"
              className="inline-flex items-center justify-center border border-[#D8C7A3]/50 bg-[#B77C53]/90 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F0E6] active:scale-[0.98]"
            >
              Reserve
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center text-[#F5F0E6] border border-[#D8C7A3]/30 bg-[#182D29]/40 hover:bg-[#182D29]/70 transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#182D29] text-[#F5F0E6] px-6 pt-28 pb-10 lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col space-y-2"
            >
              {teeraConfig.navigation.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  className="flex items-baseline justify-between border-b border-[#D8C7A3]/15 py-4 font-serif text-3xl font-normal tracking-wide text-[#F5F0E6] active:text-[#D8C7A3]"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#D8C7A3]/60">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-5 pt-6">
              <a
                href="#reserve"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center bg-[#B77C53] py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F5F0E6] active:bg-[#9B7652]"
              >
                Reserve a Table
              </a>
              <p className="text-center font-serif italic text-sm text-[#D8C7A3]/80">
                {teeraConfig.brand.primaryConcept}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
