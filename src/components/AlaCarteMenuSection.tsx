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
// 1 = Spread 1: Welcome Letter (Left) | South Indian Classics (Right)
// 2 = Spread 2: Fusion Dosas & Daily Thalis (Left) | Pizza, Sandwich, Burger & Pasta (Right)
// 3 = Spread 3: Indo-Chinese Manchurian & Rice (Left) | Chilli Paneer, Starters & Party Note (Right)
// 4 = Closed Back Cover ("Thank You")

const SOUTH_CLASSIC_IDS = new Set([
  "si-idli",
  "si-fried-idli",
  "si-sambar-vada",
  "si-upma",
  "si-uttapam",
  "si-masala-dosa",
  "si-benne-dosa",
  "si-loni-dosa",
]);

const SOUTH_FUSION_IDS = new Set([
  "si-jini-dosa",
  "si-cheese-dosa",
  "si-paneer-cheese-dosa",
  "si-pizza-hut-dosa",
]);

const INDO_WOK_IDS = new Set([
  "ic-manchurian-gravy",
  "ic-dry-manchurian",
  "ic-manchurian",
  "ic-sweet-manchurian",
  "ic-fried-rice",
  "ic-manchurian-rice",
]);

const INDO_STARTER_IDS = new Set([
  "ic-chilli-paneer",
  "ic-paneer-65",
  "ic-crispy-veg",
  "ic-veg-bhaji",
]);

function SingleColMenuRow({ item }: { item: AlaCarteItem }) {
  const { addToCart } = useStore();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const activeVariant = item.variants[selectedVariantIdx] ?? item.variants[0];

  return (
    <div className="group border-b border-gold/15 py-2.5 last:border-b-0">
      <div className="flex items-baseline justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span
            title="100% Pure Veg"
            className="inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-[2px] border border-emerald-400"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <h4 className="font-serif text-base font-semibold tracking-wide text-[#FAF1E4] group-hover:text-gold-light transition-colors truncate">
            {item.name}
          </h4>
          {item.bestseller && (
            <Sparkles className="h-3 w-3 shrink-0 text-saffron-light" />
          )}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span className="font-display text-sm font-bold text-gold-light sm:text-base">
            {formatINR(activeVariant.price)}
          </span>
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
            className="inline-flex items-center gap-0.5 rounded-full border border-gold/50 bg-gold/15 px-2.5 py-0.5 text-[10px] font-bold text-gold-light transition hover:bg-gold hover:text-obsidian"
          >
            <Plus className="h-2.5 w-2.5" />
            ADD
          </button>
        </div>
      </div>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 pl-5">
        {item.description && (
          <p className="text-[11px] leading-snug text-sandstone-light/65 line-clamp-1">
            {item.description}
          </p>
        )}

        {item.variants.length > 1 ? (
          <div className="inline-flex rounded-full border border-gold/25 bg-[#2A1008] p-0.5 shrink-0">
            {item.variants.map((variant, idx) => (
              <button
                key={variant.label}
                type="button"
                onClick={() => setSelectedVariantIdx(idx)}
                className={`rounded-full px-2 py-0.5 text-[9px] font-bold transition ${
                  idx === selectedVariantIdx
                    ? "bg-gold text-obsidian"
                    : "text-sandstone-light/70 hover:text-ivory"
                }`}
              >
                {variant.label} {formatINR(variant.price)}
              </button>
            ))}
          </div>
        ) : (
          <span className="text-[10px] text-sandstone-light/45 shrink-0">
            {activeVariant.label}
          </span>
        )}
      </div>
    </div>
  );
}

/** Realistic Metallic Spiral Wire-O Rings connecting the two pages */
function SpiralBindingSpine() {
  return (
    <div
      aria-hidden
      className="pointer-events-none hidden lg:flex absolute inset-y-4 left-1/2 z-30 w-8 -translate-x-1/2 flex-col justify-evenly items-center"
    >
      {Array.from({ length: 16 }).map((_, idx) => (
        <div key={idx} className="relative flex w-full items-center justify-center">
          {/* Left & Right punched paper holes */}
          <span className="h-2.5 w-2.5 rounded-full bg-[#180704] shadow-inner ring-1 ring-gold/30" />
          <span className="mx-1 h-2 flex-1 rounded-full bg-gradient-to-b from-[#DFBC7A] via-[#8F6A28] to-[#2B1508] shadow-[0_2px_4px_rgba(0,0,0,0.75)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#180704] shadow-inner ring-1 ring-gold/30" />
        </div>
      ))}
    </div>
  );
}

/** Ornate inner double-line corner frame matching classic printed restaurant menus */
function PageBorderFrame({
  children,
  pageNumber,
}: {
  children: React.ReactNode;
  pageNumber: string;
}) {
  return (
    <div className="relative flex h-full flex-col justify-between border border-gold/40 p-5 sm:p-7">
      {/* Decorative Gold Corner Flourishes */}
      <span className="pointer-events-none absolute left-1.5 top-1.5 h-3 w-3 border-l border-t border-gold/75" />
      <span className="pointer-events-none absolute right-1.5 top-1.5 h-3 w-3 border-r border-t border-gold/75" />
      <span className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b border-l border-gold/75" />
      <span className="pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 border-b border-r border-gold/75" />

      <div className="flex-1">{children}</div>

      <div className="mt-4 flex items-center justify-between border-t border-gold/20 pt-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light/70">
        <span>{BRAND_INFO.name}</span>
        <span>{pageNumber}</span>
      </div>
    </div>
  );
}

export function AlaCarteMenuSection() {
  const { kitchenSettings, addToCart } = useStore();
  const runwayRef = useRef<HTMLDivElement>(null);
  const [bookStep, setBookStep] = useState<number>(0); // 0=Front Cover, 1..3=Spreads, 4=Back Cover
  const [flipDir, setFlipDir] = useState<1 | -1>(1);
  const [searchQuery, setSearchQuery] = useState("");
  const manualLockUntil = useRef<number>(0);

  const turnToStep = (next: number, isManual = true) => {
    const clamped = Math.max(0, Math.min(4, next));
    if (clamped === bookStep) return;
    if (isManual) {
      manualLockUntil.current = Date.now() + 1400;
    }
    setFlipDir(clamped > bookStep ? 1 : -1);
    setBookStep(clamped);
  };

  // Smooth desktop Scroll-Driven Book Sequence (Closed -> Spread 1 -> Spread 2 -> Spread 3 -> Back Cover)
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
          p < 0.14 ? 0 : p < 0.36 ? 1 : p < 0.6 ? 2 : p < 0.84 ? 3 : 4;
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

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALA_CARTE_MENU.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.subCategory?.toLowerCase().includes(q) ?? false) ||
        (item.description?.toLowerCase().includes(q) ?? false)
    );
  }, [searchQuery]);

  const southClassics = useMemo(
    () => ALA_CARTE_MENU.filter((i) => SOUTH_CLASSIC_IDS.has(i.id)),
    []
  );
  const southFusion = useMemo(
    () => ALA_CARTE_MENU.filter((i) => SOUTH_FUSION_IDS.has(i.id)),
    []
  );
  const fastFoodItems = useMemo(
    () => ALA_CARTE_MENU.filter((i) => i.category === "pizza-fastfood"),
    []
  );
  const indoWokItems = useMemo(
    () => ALA_CARTE_MENU.filter((i) => INDO_WOK_IDS.has(i.id)),
    []
  );
  const indoStarterItems = useMemo(
    () => ALA_CARTE_MENU.filter((i) => INDO_STARTER_IDS.has(i.id)),
    []
  );

  const thaliHighlights = [
    {
      id: "standard-thali",
      name: "Standard Veg Thali Box",
      price: kitchenSettings.standardThaliPrice,
      desc: "2 Sabzi, Dal Fry, Jeera Rice, 4 Fulka Roti, Salad & Pickle",
    },
    {
      id: "deluxe-thali",
      name: "Deluxe Paneer & Sweet Thali",
      price: kitchenSettings.deluxeThaliPrice,
      desc: "Paneer Sabzi, Dry Veg, Dal Makhani, Pulao, 4 Butter Roti & Sweet",
    },
    {
      id: "pg-trial-meal",
      name: "Student / PG Trial Meal",
      price: kitchenSettings.trialThaliPrice,
      desc: "Taste Ghar Ka Khana before subscribing to monthly plans",
    },
  ];

  return (
    <section
      id="menu"
      className="relative bg-gradient-to-b from-[#FAF1E4] via-[#F5E3C8] to-[#EED4AE] text-bronze"
    >
      <HeritageFrieze />

      <div className="mx-auto w-full max-w-[1520px] px-4 pt-16 pb-10 sm:px-8 lg:px-12 sm:pt-24">
        {/* Heading + Quick Search */}
        <div className="flex flex-col justify-between gap-5 border-b border-bronze/20 pb-7 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-white/75 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta">
              <BookOpen className="h-3.5 w-3.5" />
              Printed Restaurant Menu Book
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-bronze sm:text-5xl">
              Explore Our{" "}
              <span className="text-terracotta italic font-semibold">
                Spiral Menu Book
              </span>
            </h2>
            <p className="max-w-xl text-sm text-bronze/80">
              Pure single-column classic menu pages — scroll down on desktop or
              tap any page tab below to flip through the book.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bronze/45" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim() && (bookStep === 0 || bookStep === 4)) {
                  setBookStep(1);
                }
              }}
              placeholder="Search dosa, paneer, pizza..."
              className="w-full rounded-full border border-bronze/20 bg-white py-2.5 pl-10 pr-4 text-xs text-bronze placeholder:text-bronze/45 focus:border-terracotta focus:outline-none"
            />
          </div>
        </div>

        {/* Clean Page Tabs */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {[
            { step: 0, label: "Front Cover" },
            { step: 1, label: "Pages 01–02 • Welcome & South Indian" },
            { step: 2, label: "Pages 03–04 • Dosas, Pizza & Pasta" },
            { step: 3, label: "Pages 05–06 • Indo-Chinese Wok" },
            { step: 4, label: "Back Cover • Thank You" },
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

        {/* Scroll-Driven Book Runway */}
        <div ref={runwayRef} className="relative mt-8 lg:min-h-[195vh]">
          <div className="lg:sticky lg:top-16 flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              {/* STATE 0: CLOSED FRONT HARDCOVER */}
              {bookStep === 0 && !isSearching && (
                <motion.div
                  key="front-cover"
                  initial={{ opacity: 0, rotateY: -22, scale: 0.94 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: -32, scale: 0.96 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  style={{ perspective: "1800px" }}
                  className="relative mx-auto w-full max-w-[440px]"
                >
                  {/* Realistic Paper Stack Edge */}
                  <div
                    aria-hidden
                    className="absolute inset-y-3 -right-2.5 w-4 rounded-r-2xl border-y border-r border-bronze/40 bg-[repeating-linear-gradient(90deg,#f5e9d3_0px,#f5e9d3_2px,#d8c19d_2px,#d8c19d_3px)] shadow-md"
                  />

                  <div className="relative overflow-hidden rounded-r-[1.8rem] rounded-l-xl border-2 border-gold/75 bg-gradient-to-br from-[#4D2412] via-[#35170B] to-[#1E0B05] p-6 text-center text-ivory shadow-[0_32px_75px_rgba(28,10,8,0.5)] sm:p-8">
                    <div className="relative border border-gold/55 p-6 space-y-5">
                      <span className="pointer-events-none absolute left-1.5 top-1.5 h-3 w-3 border-l border-t border-gold/80" />
                      <span className="pointer-events-none absolute right-1.5 top-1.5 h-3 w-3 border-r border-t border-gold/80" />
                      <span className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b border-l border-gold/80" />
                      <span className="pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 border-b border-r border-gold/80" />

                      <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold-light">
                        100% Pure Vegetarian • Nagpur
                      </p>

                      <div className="flex justify-center">
                        <BrandLogo variant="dark" size={80} showWordmark={false} />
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

                      <p className="text-xs leading-relaxed text-sandstone-light/80">
                        South Indian • Pizzas &amp; Burgers • Sandwiches •
                        Pasta • Indo-Chinese Wok • Royal Veg Thalis
                      </p>

                      <button
                        type="button"
                        onClick={() => turnToStep(1, true)}
                        className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 text-xs font-bold text-obsidian shadow-gold transition hover:scale-105"
                      >
                        <BookOpen className="h-4 w-4" />
                        Open Menu Book →
                      </button>

                      <p className="text-[10px] text-sandstone-light/55">
                        FSSAI Lic. {BRAND_INFO.fssai}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STATES 1..3: OPEN SPIRAL-BOUND TWO-PAGE MENU BOOK (NO PHOTOS, SINGLE COLUMN ONLY) */}
              {((bookStep >= 1 && bookStep <= 3) || isSearching) && (
                <motion.div
                  key="open-book"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="relative w-full max-w-[1140px]"
                >
                  {/* Hardcover Under-Board */}
                  <div className="relative rounded-[1.5rem] border-2 border-gold/65 bg-[#2A1107] p-2 shadow-[0_36px_85px_rgba(28,10,8,0.55)] sm:p-3">
                    {/* Center Metallic Spiral Wire-O Rings */}
                    <SpiralBindingSpine />

                    <div
                      style={{ perspective: "2000px" }}
                      className="relative overflow-hidden rounded-xl"
                    >
                      <AnimatePresence mode="wait" custom={flipDir}>
                        <motion.div
                          key={isSearching ? "search-spread" : `spread-${bookStep}`}
                          custom={flipDir}
                          initial={{
                            rotateY: flipDir > 0 ? 40 : -40,
                            opacity: 0.25,
                          }}
                          animate={{
                            rotateY: 0,
                            opacity: 1,
                          }}
                          exit={{
                            rotateY: flipDir > 0 ? -40 : 40,
                            opacity: 0.25,
                          }}
                          transition={{
                            duration: 0.42,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{
                            transformOrigin: "center center",
                            transformStyle: "preserve-3d",
                          }}
                          className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4"
                        >
                          {/* SEARCH VIEW OVERRIDE */}
                          {isSearching ? (
                            <>
                              <div className="rounded-lg bg-gradient-to-br from-[#4D2612] via-[#3F1E0E] to-[#32170A] p-3 text-ivory shadow-inner">
                                <PageBorderFrame pageNumber="Search Index">
                                  <div className="space-y-2 border-b border-gold/30 pb-3">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-light">
                                      Menu Search
                                    </p>
                                    <h3 className="font-display text-2xl font-bold text-gold-light">
                                      Results for &ldquo;{searchQuery}&rdquo;
                                    </h3>
                                  </div>
                                  <div className="mt-2">
                                    {searchResults
                                      .slice(0, Math.ceil(searchResults.length / 2))
                                      .map((item) => (
                                        <SingleColMenuRow
                                          key={item.id}
                                          item={item}
                                        />
                                      ))}
                                    {searchResults.length === 0 && (
                                      <p className="py-10 text-center text-xs text-sandstone-light/65">
                                        No dishes found matching &ldquo;
                                        {searchQuery}&rdquo;.
                                      </p>
                                    )}
                                  </div>
                                </PageBorderFrame>
                              </div>

                              <div className="rounded-lg bg-gradient-to-bl from-[#4D2612] via-[#3F1E0E] to-[#32170A] p-3 text-ivory shadow-inner">
                                <PageBorderFrame pageNumber="Continued">
                                  <div className="space-y-2 border-b border-gold/30 pb-3">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-light">
                                      100% Pure Veg
                                    </p>
                                    <h3 className="font-display text-2xl font-bold text-gold-light">
                                      More Matching Dishes
                                    </h3>
                                  </div>
                                  <div className="mt-2">
                                    {searchResults
                                      .slice(Math.ceil(searchResults.length / 2))
                                      .map((item) => (
                                        <SingleColMenuRow
                                          key={item.id}
                                          item={item}
                                        />
                                      ))}
                                  </div>
                                </PageBorderFrame>
                              </div>
                            </>
                          ) : bookStep === 1 ? (
                            /* SPREAD 1: WELCOME LETTER (LEFT) | SOUTH INDIAN CLASSICS (RIGHT) */
                            <>
                              {/* Left Page: Pure Editorial Hospitality Welcome (Matches Reference Photo!) */}
                              <div className="rounded-lg bg-gradient-to-br from-[#522914] via-[#42200F] to-[#34180B] p-3 text-ivory shadow-inner">
                                <PageBorderFrame pageNumber="Page 01">
                                  <div className="flex h-full flex-col justify-center space-y-5 py-4 text-center sm:px-4">
                                    <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold-light">
                                      Namaste &amp; Welcome To
                                    </p>
                                    <h3 className="font-display text-3xl font-bold italic leading-snug text-gold-light sm:text-4xl">
                                      A World of Pure-Veg Flavors
                                    </h3>
                                    <div className="mx-auto h-[1px] w-20 bg-gold/60" />

                                    <p className="text-xs leading-relaxed text-sandstone-light/90 sm:text-sm">
                                      We warmly welcome you to{" "}
                                      <strong className="text-gold-light">
                                        {BRAND_INFO.name}
                                      </strong>{" "}
                                      ({BRAND_INFO.cateringBrandName} &amp; Daily
                                      Mega Kitchen), where every dish reflects
                                      authentic Indian warmth, hygiene, and
                                      homestyle taste.
                                    </p>
                                    <p className="text-xs leading-relaxed text-sandstone-light/85 sm:text-sm">
                                      From crisp butter-roasted Dosas to
                                      sizzling Indo-Chinese wok bowls and daily
                                      Chakki Atta Thalis — everything is cooked
                                      fresh daily in{" "}
                                      <strong className="text-ivory">
                                        100% Pure Sunflower Oil
                                      </strong>{" "}
                                      at Sarvashree Nagar, Nagpur.
                                    </p>
                                    <p className="text-xs italic text-gold-light/85">
                                      &ldquo;Prepared fresh, served with grace —
                                      Nikhil Yerguntwar&rdquo;
                                    </p>
                                  </div>
                                </PageBorderFrame>
                              </div>

                              {/* Right Page: South Indian Delights (Single Column) */}
                              <div className="rounded-lg bg-gradient-to-bl from-[#522914] via-[#42200F] to-[#34180B] p-3 text-ivory shadow-inner">
                                <PageBorderFrame pageNumber="Page 02">
                                  <div className="flex items-baseline justify-between border-b border-gold/35 pb-2.5">
                                    <h3 className="font-display text-xl font-bold uppercase tracking-wider text-gold-light sm:text-2xl">
                                      South Indian Delights
                                    </h3>
                                    <span className="text-[10px] font-semibold uppercase tracking-widest text-emerald-300">
                                      Fresh Tawa
                                    </span>
                                  </div>
                                  <div className="mt-1">
                                    {southClassics.map((item) => (
                                      <SingleColMenuRow
                                        key={item.id}
                                        item={item}
                                      />
                                    ))}
                                  </div>
                                </PageBorderFrame>
                              </div>
                            </>
                          ) : bookStep === 2 ? (
                            /* SPREAD 2: FUSION DOSAS & THALIS (LEFT) | PIZZA, SANDWICH, BURGER & PASTA (RIGHT) */
                            <>
                              <div className="rounded-lg bg-gradient-to-br from-[#522914] via-[#42200F] to-[#34180B] p-3 text-ivory shadow-inner">
                                <PageBorderFrame pageNumber="Page 03">
                                  <div className="flex items-baseline justify-between border-b border-gold/35 pb-2">
                                    <h3 className="font-display text-xl font-bold uppercase tracking-wider text-gold-light">
                                      Signature Fusion Dosas
                                    </h3>
                                    <span className="text-[10px] font-semibold uppercase text-saffron-light">
                                      Chef&apos;s Special
                                    </span>
                                  </div>
                                  <div className="mt-1">
                                    {southFusion.map((item) => (
                                      <SingleColMenuRow
                                        key={item.id}
                                        item={item}
                                      />
                                    ))}
                                  </div>

                                  <div className="mt-4 flex items-baseline justify-between border-b border-gold/35 pb-2">
                                    <h3 className="font-display text-xl font-bold uppercase tracking-wider text-gold-light">
                                      Daily Kitchen Thalis
                                    </h3>
                                    <span className="text-[10px] font-semibold uppercase text-emerald-300">
                                      Lunch &amp; Dinner
                                    </span>
                                  </div>
                                  <div className="mt-1 divide-y divide-gold/15">
                                    {thaliHighlights.map((t) => (
                                      <div
                                        key={t.id}
                                        className="flex items-center justify-between gap-3 py-2.5"
                                      >
                                        <div className="min-w-0">
                                          <h4 className="font-serif text-base font-semibold text-[#FAF1E4]">
                                            {t.name}
                                          </h4>
                                          <p className="text-[11px] text-sandstone-light/65 line-clamp-1">
                                            {t.desc}
                                          </p>
                                        </div>
                                        <div className="flex items-center gap-2.5 shrink-0">
                                          <span className="font-display text-sm font-bold text-gold-light sm:text-base">
                                            {formatINR(t.price)}
                                          </span>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              addToCart({
                                                key: `book-${t.id}`,
                                                id: t.id,
                                                name: t.name,
                                                variantLabel: "Daily Box",
                                                unitPrice: t.price,
                                                category: "Daily Thali",
                                              })
                                            }
                                            className="inline-flex items-center gap-0.5 rounded-full border border-gold/50 bg-gold/15 px-2.5 py-0.5 text-[10px] font-bold text-gold-light hover:bg-gold hover:text-obsidian"
                                          >
                                            <Plus className="h-2.5 w-2.5" />
                                            ADD
                                          </button>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </PageBorderFrame>
                              </div>

                              {/* Right Page: Pizza, Sandwich, Burger & Pasta (Single Column) */}
                              <div className="rounded-lg bg-gradient-to-bl from-[#522914] via-[#42200F] to-[#34180B] p-3 text-ivory shadow-inner">
                                <PageBorderFrame pageNumber="Page 04">
                                  <div className="flex items-baseline justify-between border-b border-gold/35 pb-2">
                                    <h3 className="font-display text-xl font-bold uppercase tracking-wider text-gold-light">
                                      Pizza, Sandwich, Burger &amp; Pasta
                                    </h3>
                                  </div>
                                  <div className="mt-1">
                                    {fastFoodItems.map((item) => (
                                      <SingleColMenuRow
                                        key={item.id}
                                        item={item}
                                      />
                                    ))}
                                  </div>
                                </PageBorderFrame>
                              </div>
                            </>
                          ) : (
                            /* SPREAD 3: INDO-CHINESE WOK (LEFT) | STARTERS & HARI FOOD CATERERS (RIGHT) */
                            <>
                              <div className="rounded-lg bg-gradient-to-br from-[#522914] via-[#42200F] to-[#34180B] p-3 text-ivory shadow-inner">
                                <PageBorderFrame pageNumber="Page 05">
                                  <div className="flex items-baseline justify-between border-b border-gold/35 pb-2.5">
                                    <h3 className="font-display text-xl font-bold uppercase tracking-wider text-gold-light">
                                      Indo-Chinese Wok
                                    </h3>
                                    <span className="text-[10px] font-semibold uppercase tracking-widest text-saffron-light">
                                      Half / Full
                                    </span>
                                  </div>
                                  <div className="mt-1">
                                    {indoWokItems.map((item) => (
                                      <SingleColMenuRow
                                        key={item.id}
                                        item={item}
                                      />
                                    ))}
                                  </div>
                                </PageBorderFrame>
                              </div>

                              <div className="rounded-lg bg-gradient-to-bl from-[#522914] via-[#42200F] to-[#34180B] p-3 text-ivory shadow-inner">
                                <PageBorderFrame pageNumber="Page 06">
                                  <div className="flex items-baseline justify-between border-b border-gold/35 pb-2.5">
                                    <h3 className="font-display text-xl font-bold uppercase tracking-wider text-gold-light">
                                      Paneer &amp; Crispy Starters
                                    </h3>
                                    <span className="text-[10px] font-semibold uppercase tracking-widest text-emerald-300">
                                      100% Pure Veg
                                    </span>
                                  </div>
                                  <div className="mt-1">
                                    {indoStarterItems.map((item) => (
                                      <SingleColMenuRow
                                        key={item.id}
                                        item={item}
                                      />
                                    ))}
                                  </div>

                                  <div className="mt-6 rounded-xl border border-gold/35 bg-[#2A1107]/85 p-4 text-center">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-light">
                                      Hosting a Party or Family Event?
                                    </p>
                                    <p className="mt-1 font-serif text-lg font-bold text-ivory">
                                      Book via {BRAND_INFO.cateringBrandName}
                                    </p>
                                    <p className="mt-1 text-xs text-sandstone-light/75">
                                      Custom 25 to 1,500+ plate pure-veg buffets
                                      with live chaat, dosa &amp; dessert
                                      counters.
                                    </p>
                                    <a
                                      href="#party-caterers"
                                      className="mt-3 inline-block rounded-full bg-gold-gradient px-4 py-1.5 text-[11px] font-bold text-obsidian"
                                    >
                                      Explore Party Packages ↓
                                    </a>
                                  </div>
                                </PageBorderFrame>
                              </div>
                            </>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Clean Bottom Book Turn Controls */}
                    <div className="mt-3 flex items-center justify-between gap-3 px-2 py-1 text-ivory">
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery("");
                          turnToStep(bookStep - 1, true);
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-[#1B0806] px-4 py-2 text-xs font-bold text-gold-light transition hover:bg-gold hover:text-obsidian"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        {bookStep === 1 ? "Front Cover" : "Previous Spread"}
                      </button>

                      <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-sandstone-light/80">
                        <span>
                          Spread {Math.min(3, Math.max(1, bookStep))} of 3
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery("");
                          turnToStep(bookStep + 1, true);
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-gold-gradient px-4 py-2 text-xs font-bold text-obsidian shadow-gold transition hover:scale-105"
                      >
                        {bookStep === 3 ? "Close Menu Book" : "Turn Page"}
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STATE 4: CLOSED BACK COVER ("THANK YOU") */}
              {bookStep === 4 && !isSearching && (
                <motion.div
                  key="back-cover"
                  initial={{ opacity: 0, rotateY: 24, scale: 0.94 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: 32, scale: 0.96 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  style={{ perspective: "1800px" }}
                  className="relative mx-auto w-full max-w-[440px]"
                >
                  <div
                    aria-hidden
                    className="absolute inset-y-3 -left-2.5 w-4 rounded-l-2xl border-y border-l border-bronze/40 bg-[repeating-linear-gradient(90deg,#f5e9d3_0px,#f5e9d3_2px,#d8c19d_2px,#d8c19d_3px)] shadow-md"
                  />

                  <div className="relative overflow-hidden rounded-l-[1.8rem] rounded-r-xl border-2 border-gold/75 bg-gradient-to-br from-[#4D2412] via-[#35170B] to-[#1E0B05] p-6 text-center text-ivory shadow-[0_32px_75px_rgba(28,10,8,0.5)] sm:p-8">
                    <div className="relative border border-gold/55 p-6 space-y-5">
                      <span className="pointer-events-none absolute left-1.5 top-1.5 h-3 w-3 border-l border-t border-gold/80" />
                      <span className="pointer-events-none absolute right-1.5 top-1.5 h-3 w-3 border-r border-t border-gold/80" />
                      <span className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b border-l border-gold/80" />
                      <span className="pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 border-b border-r border-gold/80" />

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
                        <p className="mt-1 font-serif text-base italic text-gold-light">
                          {BRAND_INFO.name} • {BRAND_INFO.cateringBrandName}
                        </p>
                      </div>

                      <div className="mx-auto h-[1px] w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />

                      <p className="text-xs leading-relaxed text-sandstone-light/80">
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
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold/45 bg-obsidian/70 px-5 py-2.5 text-xs font-semibold text-gold-light transition hover:border-gold"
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
