"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { teeraConfig, type DietaryType, type MenuItem } from "@/config/teera";

function DietaryIndicator({ type }: { type: DietaryType }) {
  const isVeg = type === "veg";
  return (
    <span
      title={isVeg ? "Vegetarian" : "Non-Vegetarian"}
      aria-label={isVeg ? "Vegetarian" : "Non-Vegetarian"}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center border ${
        isVeg ? "border-[#2D6A4F]" : "border-[#9B3B2B]"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isVeg ? "bg-[#2D6A4F]" : "bg-[#9B3B2B]"
        }`}
      />
    </span>
  );
}

function MenuRow({ item }: { item: MenuItem }) {
  return (
    <article className="flex gap-4 border-b border-[#D8C7A3]/60 pb-6">
      {item.image && (
        <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-md border border-[#D8C7A3]/60 bg-[#182D29]">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
      )}

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <DietaryIndicator type={item.dietary} />
            <h3 className="font-serif text-xl sm:text-[22px] font-medium leading-snug text-[#182D29]">
              {item.name}
            </h3>
          </div>
          <span className="shrink-0 font-serif text-lg font-medium text-[#9B7652]">
            {item.price}
          </span>
        </div>

        <p className="mt-1.5 text-sm leading-relaxed text-[#182D29]/75">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<string>(
    teeraConfig.menu.categories[0].id
  );
  const [showFullMenu, setShowFullMenu] = useState(false);

  const currentCategory = teeraConfig.menu.categories.find(
    (c) => c.id === activeCategory
  );
  const items = teeraConfig.menu.items.filter(
    (item) => item.categoryId === activeCategory
  );

  return (
    <section id="menu" className="bg-[#F5F0E6] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#9B7652]">
            {teeraConfig.menu.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#182D29]">
            {teeraConfig.menu.heading}
          </h2>
          <p className="mt-4 inline-block rounded-sm border border-[#D8C7A3] bg-[#D8C7A3]/20 px-4 py-1.5 text-xs text-[#182D29]/80">
            {teeraConfig.menu.isSampleNotice}
          </p>
        </motion.div>

        {/* Category Tabs */}
        {!showFullMenu && (
          <div
            role="tablist"
            aria-label="Menu categories"
            className="mt-10 flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-2 -mx-5 px-5 sm:mx-0 sm:px-0"
          >
            {teeraConfig.menu.categories.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative shrink-0 px-4 sm:px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] transition-colors duration-300 ${
                    isActive
                      ? "bg-[#182D29] text-[#F5F0E6]"
                      : "border border-[#D8C7A3]/80 bg-transparent text-[#182D29]/75 hover:border-[#182D29]/40 hover:text-[#182D29]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Active Category or Full Menu */}
        {showFullMenu ? (
          <div className="mt-12 space-y-14">
            {teeraConfig.menu.categories.map((category) => {
              const catItems = teeraConfig.menu.items.filter(
                (item) => item.categoryId === category.id
              );
              return (
                <div key={category.id}>
                  <div className="border-b border-[#182D29]/20 pb-3 mb-7 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="font-serif text-3xl text-[#182D29]">
                      {category.label}
                    </h3>
                    <p className="font-serif italic text-base text-[#9B7652]">
                      {category.subtitle}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-2">
                    {catItems.map((item) => (
                      <MenuRow key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <>
            {currentCategory && (
              <p className="mt-6 text-center font-serif italic text-lg text-[#9B7652]">
                {currentCategory.subtitle}
              </p>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-2"
              >
                {items.map((item) => (
                  <MenuRow key={item.id} item={item} />
                ))}
              </motion.div>
            </AnimatePresence>
          </>
        )}

        {/* View Full Menu Toggle */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setShowFullMenu((prev) => !prev)}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#182D29]/35 bg-transparent px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#182D29] transition-colors hover:bg-[#182D29] hover:text-[#F5F0E6]"
          >
            <span>{showFullMenu ? "Browse by Category" : "View Full Menu"}</span>
            {showFullMenu ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
