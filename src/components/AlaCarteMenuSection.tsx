"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-react";
import { ALA_CARTE_MENU, AlaCarteItem, BRAND_INFO } from "@/data/menuData";
import { useStore } from "@/context/StoreContext";
import { BrandLogo } from "@/components/BrandLogo";
import {
  Heritage3DCaravanBorder,
  HeritageFrieze,
} from "@/components/HeritageFrieze";
import { formatINR } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger);

// Book States:
// 0 = Closed Front Cover
// 1 = Page 1: South Indian Delights
// 2 = Page 2: Pizza, Sandwich, Burger & Pasta
// 3 = Page 3: Indo-Chinese Wok (Half / Full)
// 4 = Page 4: Daily Thali & Signature Combos
// 5 = Closed Back Cover ("Thank You")

interface MenuSpreadInfo {
  step: number;
  pageLabel: string;
  shortTab: string;
  title: string;
  tagline: string;
  image: string;
  categoryKey?: "south-indian" | "pizza-fastfood" | "indo-chinese";
}

const BOOK_SPREADS: MenuSpreadInfo[] = [
  {
    step: 1,
    pageLabel: "Page 01",
    shortTab: "01 South Indian",
    title: "South Indian Delights",
    tagline: "Crisp white-butter dosas, fluffy steamed idlis & drumstick sambar.",
    image: "/images/south-indian.jpg",
    categoryKey: "south-indian",
  },
  {
    step: 2,
    pageLabel: "Page 02",
    shortTab: "02 Pizza & Fast Food",
    title: "Pizza, Sandwich, Burger & Pasta",
    tagline: "Molten cheese crusts, Bombay grilled sandwiches & Alfredo bowls.",
    image: "/images/hero-banner-4k.jpg",
    categoryKey: "pizza-fastfood",
  },
  {
    step: 3,
    pageLabel: "Page 03",
    shortTab: "03 Indo-Chinese",
    title: "Indo-Chinese Wok (Half / Full)",
    tagline: "Sizzling wok Manchurian, Chilli Paneer & smoky fried rice.",
    image: "/images/mega-kitchen.jpg",
    categoryKey: "indo-chinese",
  },
  {
    step: 4,
    pageLabel: "Page 04",
    shortTab: "04 Daily Thalis",
    title: "Royal Veg Thalis & Trial Meals",
    tagline: "Homestyle pure-sunflower-oil thalis & fresh chakki atta fulkas.",
    image: "/images/hero-thali.jpg",
  },
];

function MenuBookLineItem({ item }: { item: AlaCarteItem }) {
  const { addToCart } = useStore();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const activeVariant = item.variants[selectedVariantIdx] ?? item.variants[0];

  return (
    <div className="group flex flex-col gap-1.5 border-b border-bronze/15 py-2.5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span
              title="100% Pure Veg"
              className="inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-[2px] border border-emerald-herb"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-herb" />
            </span>
            <h4 className="font-serif text-sm font-bold text-bronze group-hover:text-terracotta sm:text-base">
              {item.name}
            </h4>
            {item.bestseller && (
              <Sparkles className="h-3 w-3 shrink-0 text-saffron" />
            )}
          </div>
          {item.description && (
            <p className="mt-0.5 text-[10px] text-bronze/65 line-clamp-1">
              {item.description}
            </p>
          )}
        </div>
        <span className="font-display text-sm font-bold text-terracotta shrink-0 sm:text-base">
          {formatINR(activeVariant.price)}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        {item.variants.length > 1 ? (
          <div className="inline-flex rounded-full border border-bronze/20 bg-[#F3E1C7]/70 p-0.5">
            {item.variants.map((variant, idx) => (
              <button
                key={variant.label}
                type="button"
                onClick={() => setSelectedVariantIdx(idx)}
                className={`rounded-full px-2 py-0.5 text-[9px] font-bold transition ${
                  idx === selectedVariantIdx
                    ? "bg-terracotta text-ivory"
                    : "text-bronze/75 hover:text-bronze"
                }`}
              >
                {variant.label} {formatINR(variant.price)}
              </button>
            ))}
          </div>
        ) : (
          <span className="text-[10px] font-medium text-bronze/55">
            {activeVariant.label}
          </span>
        )}

        <button
          type="button"
          onClick={() =>
            addToCart({
              key: `${item.id}-${activeVariant.label}`,
              id: item.id,
              name: item.name,
              variantLabel: activeVariant.label,
              unitPrice: activeVariant.price,
              category: item.subCategory || item.category,
            })
          }
          className="inline-flex items-center gap-1 rounded-full bg-obsidian px-2.5 py-1 text-[10px] font-bold text-gold-light transition hover:bg-terracotta hover:text-ivory"
        >
          <Plus className="h-3 w-3" />
          ADD
        </button>
      </div>
    </div>
  );
}

export function AlaCarteMenuSection() {
  const { kitchenSettings, addToCart } = useStore();
  const runwayRef = useRef<HTMLDivElement>(null);
  const [bookStep, setBookStep] = useState<number>(0); // 0=FrontCover, 1..4=Pages, 5=BackCover
  const [flipDir, setFlipDir] = useState<1 | -1>(1);
  const [searchQuery, setSearchQuery] = useState("");
  const manualLockUntil = useRef<number>(0);

  const turnToStep = (next: number, isManual = true) => {
    const clamped = Math.max(0, Math.min(5, next));
    if (clamped === bookStep) return;
    if (isManual) {
      manualLockUntil.current = Date.now() + 1400;
    }
    setFlipDir(clamped > bookStep ? 1 : -1);
    setBookStep(clamped);
  };

  // Smooth Scroll-Driven Book Sequence on Desktop (lg+):
  // Closed Front Cover (0) -> Page 1 -> Page 2 -> Page 3 -> Page 4 -> Closed Back Cover (5)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || window.innerWidth < 1024 || !runwayRef.current) {
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: runwayRef.current,
      start: "top 30%",
      end: "bottom 75%",
      onUpdate: (self) => {
        if (Date.now() < manualLockUntil.current) return;
        const p = self.progress;
        const target =
          p < 0.14
            ? 0
            : p < 0.32
              ? 1
              : p < 0.5
                ? 2
                : p < 0.68
                  ? 3
                  : p < 0.86
                    ? 4
                    : 5;
        setBookStep((prev) => {
          if (prev !== target) {
            setFlipDir(target > prev ? 1 : -1);
          }
          return target;
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const isSearching = searchQuery.trim().length > 0;
  const activeSpread =
    BOOK_SPREADS.find((s) => s.step === bookStep) ?? BOOK_SPREADS[0];

  const pageItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return ALA_CARTE_MENU.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          (item.subCategory?.toLowerCase().includes(q) ?? false) ||
          (item.description?.toLowerCase().includes(q) ?? false)
      );
    }
    if (!activeSpread.categoryKey) return [];
    return ALA_CARTE_MENU.filter(
      (item) => item.category === activeSpread.categoryKey
    );
  }, [searchQuery, activeSpread.categoryKey]);

  const thaliPageItems = [
    {
      id: "standard-thali",
      name: "Standard Veg Thali Box",
      price: kitchenSettings.standardThaliPrice,
      desc: "2 Seasonal Sabzi, Dal Fry, Jeera Rice, 4 Fulka Roti, Salad & Pickle",
    },
    {
      id: "deluxe-thali",
      name: "Deluxe Paneer & Sweet Thali Box",
      price: kitchenSettings.deluxeThaliPrice,
      desc: "Paneer Sabzi, Dry Veg, Dal Makhani, Pulao, 4 Butter Roti, Sweet & Papad",
    },
    {
      id: "pg-trial-meal",
      name: "First-Time Student / PG Trial Meal",
      price: kitchenSettings.trialThaliPrice,
      desc: "Taste Ghar Ka Khana before subscribing to monthly PG mess plans",
    },
  ];

  return (
    <section
      id="menu"
      className="relative bg-gradient-to-b from-[#FAF1E4] via-[#F5E3C8] to-[#EED4AE] text-bronze"
    >
      <HeritageFrieze />

      <div className="mx-auto w-full max-w-[1520px] px-4 pt-16 pb-10 sm:px-8 lg:px-12 sm:pt-24">
        {/* Section Heading + Quick Search */}
        <div className="flex flex-col justify-between gap-5 border-b border-bronze/20 pb-7 lg:flex-row lg:items-end">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-white/75 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta">
              <BookOpen className="h-3.5 w-3.5" />
              Interactive Royal Menu Book
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-bronze sm:text-5xl">
              Open Our{" "}
              <span className="text-terracotta italic font-semibold">
                Kitchen Menu Book
              </span>
            </h2>
            <p className="max-w-xl text-sm text-bronze/80">
              Scroll down (on desktop) or tap <strong>Open / Turn Page</strong>{" "}
              below to flip from the Front Cover through all 4 category spreads
              to the Thank You Back Cover.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bronze/45" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim() && (bookStep === 0 || bookStep === 5)) {
                  setBookStep(1);
                }
              }}
              placeholder="Search dosa, paneer, pizza..."
              className="w-full rounded-full border border-bronze/20 bg-white py-2.5 pl-10 pr-4 text-xs text-bronze placeholder:text-bronze/45 focus:border-terracotta focus:outline-none"
            />
          </div>
        </div>

        {/* Direct Book State Bar (Works effortlessly on Mobile & Desktop) */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {[
            { step: 0, label: "Front Cover" },
            ...BOOK_SPREADS.map((s) => ({ step: s.step, label: s.shortTab })),
            { step: 5, label: "Back Cover" },
          ].map((tab) => {
            const active = !isSearching && bookStep === tab.step;
            return (
              <button
                key={tab.step}
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  turnToStep(tab.step, true);
                }}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition ${
                  active
                    ? "border-terracotta bg-terracotta text-ivory shadow-sm"
                    : "border-bronze/20 bg-white/80 text-bronze/80 hover:border-terracotta"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scroll-Driven Book Runway (lg+ auto-turns as you scroll; mobile stays fast & native) */}
        <div ref={runwayRef} className="relative mt-8 lg:min-h-[210vh]">
          <div className="lg:sticky lg:top-20 flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              {/* STATE 0: CLOSED FRONT HARDCOVER MENU BOOK */}
              {bookStep === 0 && !isSearching && (
                <motion.div
                  key="front-cover"
                  initial={{ opacity: 0, rotateY: -22, scale: 0.94 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: -35, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  style={{ perspective: "1800px" }}
                  className="relative mx-auto w-full max-w-[430px]"
                >
                  {/* Realistic Stacked Paper Thickness Right Edge */}
                  <div
                    aria-hidden
                    className="absolute inset-y-3 -right-2.5 w-4 rounded-r-2xl border-y border-r border-bronze/35 bg-[repeating-linear-gradient(90deg,#f5e9d3_0px,#f5e9d3_2px,#d8c19d_2px,#d8c19d_3px)] shadow-md"
                  />

                  {/* Embossed Leather Hardcover */}
                  <div className="relative overflow-hidden rounded-r-[1.8rem] rounded-l-lg border-2 border-gold/75 bg-gradient-to-br from-[#4D140D] via-[#2B0A07] to-[#170504] p-7 text-center text-ivory shadow-[0_30px_70px_rgba(28,10,8,0.5)] sm:p-9">
                    {/* Left Book Spine Binding Crease */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 left-0 w-7 border-r border-gold/25 bg-gradient-to-r from-black/55 via-gold/10 to-transparent"
                    />

                    {/* Inner Gold Foil Border */}
                    <div className="relative rounded-2xl border border-gold/50 px-5 py-8 space-y-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold-light">
                        100% Pure Vegetarian • Nagpur
                      </p>

                      <div className="flex justify-center">
                        <BrandLogo variant="dark" size={82} showWordmark={false} />
                      </div>

                      <div>
                        <h3 className="font-display text-3xl font-bold tracking-wide text-ivory">
                          {BRAND_INFO.name}
                        </h3>
                        <p className="mt-1 font-serif text-lg italic text-gold-light">
                          {BRAND_INFO.cateringBrandName} &amp; Daily Mega Kitchen
                        </p>
                      </div>

                      <div className="mx-auto h-[1px] w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />

                      <p className="text-xs leading-relaxed text-sandstone-light/75">
                        South Indian Delights • Stone-Baked Pizzas • Sandwiches
                        &amp; Burgers • Indo-Chinese Wok • Royal Veg Thalis
                      </p>

                      <button
                        type="button"
                        onClick={() => turnToStep(1, true)}
                        className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 text-xs font-bold text-obsidian shadow-gold transition hover:scale-105"
                      >
                        <BookOpen className="h-4 w-4" />
                        Open Menu Book →
                      </button>

                      <p className="text-[10px] text-ivory/50">
                        FSSAI Lic. {BRAND_INFO.fssai} • Scroll or tap to open
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STATES 1..4: OPEN TWO-PAGE LEATHER MENU BOOK */}
              {((bookStep >= 1 && bookStep <= 4) || isSearching) && (
                <motion.div
                  key="open-book"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="relative w-full max-w-[1160px]"
                >
                  {/* Stacked Paper Pages Underneath Both Sides */}
                  <div className="relative rounded-[1.8rem] border-2 border-gold/70 bg-gradient-to-br from-[#4D140D] via-[#2B0A07] to-[#170504] p-2 shadow-[0_32px_80px_rgba(28,10,8,0.48)] sm:p-3.5">
                    {/* Realistic Cream Paper Page Edges */}
                    <div className="relative grid grid-cols-1 overflow-hidden rounded-[1.35rem] border border-bronze/25 bg-[#FBF4E6] lg:grid-cols-12">
                      {/* LEFT PAGE: Chapter Artwork & Page Controls */}
                      <div className="relative flex flex-col justify-between border-b border-bronze/15 bg-gradient-to-br from-[#FAF0DD] to-[#EFD9B6] p-5 sm:p-7 lg:col-span-5 lg:border-b-0 lg:border-r lg:border-bronze/20">
                        {/* Subtle Book Paper Spine Gradient on Right Edge of Left Page */}
                        <div
                          aria-hidden
                          className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-bronze/15 to-transparent"
                        />

                        <div className="space-y-4">
                          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta">
                            <span>
                              {isSearching
                                ? "Menu Index"
                                : `${activeSpread.pageLabel} of 04`}
                            </span>
                            <span className="text-bronze/60">
                              {BRAND_INFO.cateringBrandName}
                            </span>
                          </div>

                          <div className="relative overflow-hidden rounded-2xl border border-gold/50 shadow-md">
                            <div className="aspect-[16/10]">
                              <img
                                src={activeSpread.image}
                                alt={activeSpread.title}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
                              <div className="absolute inset-x-4 bottom-3 text-ivory">
                                <h3 className="font-serif text-xl font-bold sm:text-2xl">
                                  {isSearching
                                    ? `Search: "${searchQuery}"`
                                    : activeSpread.title}
                                </h3>
                              </div>
                            </div>
                          </div>

                          <p className="text-xs leading-relaxed text-bronze/80">
                            {isSearching
                              ? `Found ${pageItems.length} pure-veg dishes matching "${searchQuery}".`
                              : activeSpread.tagline}
                          </p>
                        </div>

                        {/* Tactile Page Flipper Bar */}
                        <div className="mt-5 flex items-center justify-between border-t border-bronze/15 pt-4">
                          <button
                            type="button"
                            onClick={() => {
                              setSearchQuery("");
                              turnToStep(bookStep - 1, true);
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-bronze/25 bg-white/85 px-3.5 py-2 text-xs font-bold text-bronze transition hover:border-terracotta hover:text-terracotta"
                          >
                            <ChevronLeft className="h-4 w-4" />
                            {bookStep === 1 ? "Cover" : "Prev Page"}
                          </button>

                          <div className="flex items-center gap-1.5">
                            {BOOK_SPREADS.map((s) => (
                              <button
                                key={s.step}
                                type="button"
                                aria-label={s.shortTab}
                                onClick={() => {
                                  setSearchQuery("");
                                  turnToStep(s.step, true);
                                }}
                                className={`h-2 rounded-full transition-all ${
                                  !isSearching && bookStep === s.step
                                    ? "w-6 bg-terracotta"
                                    : "w-2 bg-bronze/25 hover:bg-terracotta/50"
                                }`}
                              />
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setSearchQuery("");
                              turnToStep(bookStep + 1, true);
                            }}
                            className="inline-flex items-center gap-1 rounded-full bg-obsidian px-3.5 py-2 text-xs font-bold text-gold-light transition hover:bg-terracotta hover:text-ivory"
                          >
                            {bookStep === 4 ? "Close Book" : "Turn Page"}
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {/* RIGHT PAGE: Physical 3D Hinged Turning Sheet */}
                      <div
                        style={{ perspective: "2000px" }}
                        className="relative overflow-hidden bg-[#FFFDF8] p-5 sm:p-7 lg:col-span-7"
                      >
                        {/* Subtle Spine Shadow on Left Edge of Right Page */}
                        <div
                          aria-hidden
                          className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-bronze/15 to-transparent"
                        />

                        <AnimatePresence mode="wait" custom={flipDir}>
                          <motion.div
                            key={isSearching ? "search" : `page-${bookStep}`}
                            custom={flipDir}
                            initial={{
                              rotateY: flipDir > 0 ? 78 : -78,
                              opacity: 0.25,
                            }}
                            animate={{
                              rotateY: 0,
                              opacity: 1,
                            }}
                            exit={{
                              rotateY: flipDir > 0 ? -78 : 78,
                              opacity: 0.25,
                            }}
                            transition={{
                              duration: 0.42,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{
                              transformOrigin: "left center",
                              transformStyle: "preserve-3d",
                            }}
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-terracotta/25 pb-3">
                              <div>
                                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-terracotta">
                                  {isSearching
                                    ? "All Categories"
                                    : activeSpread.pageLabel}
                                </span>
                                <h3 className="font-display text-2xl font-bold text-bronze">
                                  {isSearching
                                    ? "Search Results"
                                    : activeSpread.title}
                                </h3>
                              </div>
                              <span className="text-xs font-semibold text-emerald-herb">
                                100% Pure Veg
                              </span>
                            </div>

                            {/* Pages 1-3: Category Dishes | Page 4: Daily Thali Spread */}
                            {bookStep === 4 && !isSearching ? (
                              <div className="mt-4 space-y-3">
                                {thaliPageItems.map((thali) => (
                                  <div
                                    key={thali.id}
                                    className="flex flex-col justify-between gap-3 rounded-2xl border border-bronze/15 bg-[#FAF2E3] p-4 sm:flex-row sm:items-center"
                                  >
                                    <div>
                                      <h4 className="font-serif text-lg font-bold text-bronze">
                                        {thali.name}
                                      </h4>
                                      <p className="text-xs text-bronze/75">
                                        {thali.desc}
                                      </p>
                                    </div>
                                    <div className="flex items-center gap-3 shrink-0">
                                      <span className="font-display text-xl font-bold text-terracotta">
                                        {formatINR(thali.price)}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          addToCart({
                                            key: `book-${thali.id}`,
                                            id: thali.id,
                                            name: thali.name,
                                            variantLabel: "Daily Box",
                                            unitPrice: thali.price,
                                            category: "Daily Thali",
                                          })
                                        }
                                        className="inline-flex items-center gap-1 rounded-full bg-obsidian px-4 py-2 text-xs font-bold text-gold-light hover:bg-terracotta hover:text-ivory"
                                      >
                                        <Plus className="h-3.5 w-3.5" />
                                        ADD
                                      </button>
                                    </div>
                                  </div>
                                ))}
                                <div className="pt-2 text-center">
                                  <a
                                    href="#party-caterers"
                                    className="text-xs font-bold text-terracotta hover:underline"
                                  >
                                    Planning a Party or Wedding? Explore{" "}
                                    {BRAND_INFO.cateringBrandName} ↓
                                  </a>
                                </div>
                              </div>
                            ) : (
                              <div className="mt-2 grid grid-cols-1 gap-x-6 md:grid-cols-2">
                                {pageItems.map((item) => (
                                  <MenuBookLineItem key={item.id} item={item} />
                                ))}
                                {pageItems.length === 0 && (
                                  <div className="col-span-full py-10 text-center text-sm text-bronze/60">
                                    No dishes matched &ldquo;{searchQuery}
                                    &rdquo;.
                                  </div>
                                )}
                              </div>
                            )}
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STATE 5: CLOSED BACK COVER ("THANK YOU") */}
              {bookStep === 5 && !isSearching && (
                <motion.div
                  key="back-cover"
                  initial={{ opacity: 0, rotateY: 24, scale: 0.94 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: 35, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  style={{ perspective: "1800px" }}
                  className="relative mx-auto w-full max-w-[430px]"
                >
                  {/* Stacked Paper Thickness Left Edge */}
                  <div
                    aria-hidden
                    className="absolute inset-y-3 -left-2.5 w-4 rounded-l-2xl border-y border-l border-bronze/35 bg-[repeating-linear-gradient(90deg,#f5e9d3_0px,#f5e9d3_2px,#d8c19d_2px,#d8c19d_3px)] shadow-md"
                  />

                  <div className="relative overflow-hidden rounded-l-[1.8rem] rounded-r-lg border-2 border-gold/75 bg-gradient-to-br from-[#4D140D] via-[#2B0A07] to-[#170504] p-7 text-center text-ivory shadow-[0_30px_70px_rgba(28,10,8,0.5)] sm:p-9">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 right-0 w-7 border-l border-gold/25 bg-gradient-to-l from-black/55 via-gold/10 to-transparent"
                    />

                    <div className="relative rounded-2xl border border-gold/50 px-5 py-8 space-y-5">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-gold/15 text-gold-light">
                        <HeartHandshake className="h-6 w-6" />
                      </div>

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold-light">
                          Dhanyawad • Thank You
                        </p>
                        <h3 className="mt-1 font-display text-3xl font-bold text-ivory">
                          Thank You For Visiting
                        </h3>
                        <p className="mt-1 font-serif text-base italic text-sandstone-light/85">
                          {BRAND_INFO.name} • {BRAND_INFO.cateringBrandName}
                        </p>
                      </div>

                      <div className="mx-auto h-[1px] w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />

                      <p className="text-xs leading-relaxed text-sandstone-light/75">
                        Plot No. 16, Sarvashree Nagar, Near Ganpati Mandir,
                        Nagpur – 440034
                        <br />
                        WhatsApp &amp; Orders: {BRAND_INFO.primaryPhone}
                      </p>

                      <div className="flex flex-col gap-2.5 pt-1">
                        <a
                          href="#party-caterers"
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-xs font-bold text-obsidian shadow-gold transition hover:scale-105"
                        >
                          Explore Party Catering
                          <ArrowDown className="h-4 w-4" />
                        </a>
                        <button
                          type="button"
                          onClick={() => turnToStep(1, true)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold/40 bg-obsidian/70 px-5 py-2.5 text-xs font-semibold text-gold-light transition hover:border-gold"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Reopen Menu Book
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <Heritage3DCaravanBorder />
      <HeritageFrieze flip />
    </section>
  );
}
