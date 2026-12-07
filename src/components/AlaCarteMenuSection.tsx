"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import { ALA_CARTE_MENU, AlaCarteItem } from "@/data/menuData";
import { useStore } from "@/context/StoreContext";
import { BrandLogo } from "@/components/BrandLogo";
import {
  Heritage3DCaravanBorder,
  HeritageFrieze,
} from "@/components/HeritageFrieze";
import { formatINR } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger);

type ChapterId = "south-indian" | "pizza-fastfood" | "indo-chinese";

interface BookChapter {
  id: ChapterId;
  pageNo: string;
  label: string;
  subtitle: string;
  image: string;
  caption: string;
}

const BOOK_CHAPTERS: BookChapter[] = [
  {
    id: "south-indian",
    pageNo: "Page 01",
    label: "South Indian Delights",
    subtitle: "Idli, Medu Vada, Upma, Uttapam & Signature Benne Dosas",
    image: "/images/south-indian.jpg",
    caption: "Crisp white-butter dosas, fluffy idlis & aromatic drumstick sambar.",
  },
  {
    id: "pizza-fastfood",
    pageNo: "Page 02",
    label: "Pizza, Sandwich, Burger & Pasta",
    subtitle: "Stone-baked veg pizzas, grilled sandwiches, burgers & pasta bowls",
    image: "/images/hero-banner-4k.jpg",
    caption: "Loaded mozzarella crusts, Bombay grilled sandwiches & Alfredo pasta.",
  },
  {
    id: "indo-chinese",
    pageNo: "Page 03",
    label: "Indo-Chinese Wok (Half / Full)",
    subtitle: "High-flame Manchurian, Chilli Paneer, Paneer 65 & Fried Rice",
    image: "/images/mega-kitchen.jpg",
    caption: "Sizzling wok-tossed favourites cooked in pure sunflower oil.",
  },
];

function MenuBookRow({ item }: { item: AlaCarteItem }) {
  const { addToCart } = useStore();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const activeVariant = item.variants[selectedVariantIdx] ?? item.variants[0];

  const handleAdd = () => {
    addToCart({
      key: `${item.id}-${activeVariant.label}`,
      id: item.id,
      name: item.name,
      variantLabel: activeVariant.label,
      unitPrice: activeVariant.price,
      category: item.subCategory || item.category,
    });
  };

  return (
    <div className="group flex flex-col justify-between gap-2 border-b border-bronze/12 py-2.5 transition">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              title="100% Pure Veg"
              className="inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-[2px] border border-emerald-herb"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-herb" />
            </span>
            <h4 className="font-serif text-base font-bold text-bronze group-hover:text-terracotta transition-colors">
              {item.name}
            </h4>
            {item.bestseller && (
              <Sparkles className="h-3 w-3 text-saffron shrink-0" />
            )}
          </div>
          {item.description && (
            <p className="mt-0.5 text-[11px] leading-snug text-bronze/65 line-clamp-1">
              {item.description}
            </p>
          )}
        </div>

        <span className="font-display text-base font-bold text-terracotta shrink-0">
          {formatINR(activeVariant.price)}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        {item.variants.length > 1 ? (
          <div className="inline-flex rounded-full border border-bronze/20 bg-ivory-warm p-0.5">
            {item.variants.map((variant, idx) => {
              const active = idx === selectedVariantIdx;
              return (
                <button
                  key={variant.label}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold transition ${
                    active
                      ? "bg-terracotta text-ivory"
                      : "text-bronze/75 hover:text-bronze"
                  }`}
                >
                  {variant.label} {formatINR(variant.price)}
                </button>
              );
            })}
          </div>
        ) : (
          <span className="text-[10px] font-medium text-bronze/55">
            {activeVariant.label}
          </span>
        )}

        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1 rounded-full bg-obsidian px-3 py-1 text-[10px] font-bold text-gold-light transition hover:scale-105 hover:bg-terracotta hover:text-ivory"
        >
          <Plus className="h-3 w-3" />
          ADD
        </button>
      </div>
    </div>
  );
}

export function AlaCarteMenuSection() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const [pageIdx, setPageIdx] = useState(0);
  const [flipDirection, setFlipDirection] = useState<1 | -1>(1);
  const [searchQuery, setSearchQuery] = useState("");
  const manualLockUntil = useRef<number>(0);

  const activeChapter = BOOK_CHAPTERS[pageIdx] ?? BOOK_CHAPTERS[0];

  const goToPage = (nextIdx: number, isManual = true) => {
    const clamped =
      (nextIdx + BOOK_CHAPTERS.length) % BOOK_CHAPTERS.length;
    if (clamped === pageIdx) return;
    if (isManual) {
      manualLockUntil.current = Date.now() + 900;
    }
    setFlipDirection(clamped > pageIdx ? 1 : -1);
    setPageIdx(clamped);
  };

  // Scroll-Driven Chapter Page Turn on Desktop (lg+) without locking mobile touch scroll
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || window.innerWidth < 1024 || !runwayRef.current) {
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: runwayRef.current,
      start: "top 25%",
      end: "bottom 80%",
      onUpdate: (self) => {
        if (Date.now() < manualLockUntil.current) return;
        const p = self.progress;
        const targetIdx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
        setPageIdx((prev) => {
          if (prev !== targetIdx) {
            setFlipDirection(targetIdx > prev ? 1 : -1);
          }
          return targetIdx;
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const isSearching = searchQuery.trim().length > 0;

  const displayedItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return ALA_CARTE_MENU.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          (item.subCategory?.toLowerCase().includes(q) ?? false) ||
          (item.description?.toLowerCase().includes(q) ?? false)
      );
    }
    return ALA_CARTE_MENU.filter((item) => item.category === activeChapter.id);
  }, [searchQuery, activeChapter.id]);

  return (
    <section
      id="menu"
      className="relative bg-gradient-to-b from-[#FAF1E4] via-[#F7EAD7] to-[#F2DEC1] text-bronze"
    >
      <HeritageFrieze />

      <div className="mx-auto w-full max-w-[1520px] px-4 pt-16 pb-12 sm:px-8 lg:px-12 sm:pt-24">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-bronze/20 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <BrandLogo variant="light" size={46} showWordmark />
            <div className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-white/70 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta">
              <BookOpen className="h-3.5 w-3.5" />
              Scroll or Tap to Turn Menu Pages
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-bronze sm:text-5xl">
              Fresh Kitchen{" "}
              <span className="text-terracotta italic font-semibold">
                Signature Menu Book
              </span>
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-bronze/80 sm:text-base">
              Keep scrolling or tap a chapter bookmark below to flip smoothly
              between South Indian Delights, Fast Food, and Indo-Chinese Wok
              pages.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bronze/45" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search any dish across book..."
              className="w-full rounded-full border border-bronze/20 bg-white py-2.5 pl-10 pr-4 text-xs text-bronze placeholder:text-bronze/45 focus:border-terracotta focus:outline-none"
            />
          </div>
        </div>

        {/* Scroll-Driven Book Runway (Tall on lg+ so scrolling turns pages smoothly) */}
        <div
          ref={runwayRef}
          className="relative mt-10 lg:min-h-[185vh]"
        >
          <div className="lg:sticky lg:top-20">
            {/* Hardcover Leather & Brushed Gold Outer Book Cover */}
            <div className="relative rounded-[2.2rem] border-2 border-gold/60 bg-gradient-to-br from-[#3F130D] via-[#2B0C08] to-[#1D0705] p-2.5 shadow-[0_32px_90px_rgba(28,10,8,0.45)] sm:p-4">
              {/* Inner Gold Trim Frame */}
              <div className="relative grid grid-cols-1 overflow-hidden rounded-[1.75rem] border border-gold/40 bg-[#FDF7EC] lg:grid-cols-12">
                {/* LEFT BOOK PAGE: Chapter Cover, Photo & Bookmark Tabs */}
                <div className="relative flex flex-col justify-between border-b border-bronze/15 bg-gradient-to-br from-[#FBF2E3] to-[#F1DFC2] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:border-bronze/15">
                  <div className="space-y-4">
                    {/* Chapter Bookmark Pills */}
                    <div className="flex flex-wrap gap-2">
                      {BOOK_CHAPTERS.map((chap, idx) => {
                        const active = !isSearching && idx === pageIdx;
                        return (
                          <button
                            key={chap.id}
                            type="button"
                            onClick={() => {
                              setSearchQuery("");
                              goToPage(idx, true);
                            }}
                            className={`rounded-full border px-3 py-1.5 text-[11px] font-bold transition ${
                              active
                                ? "border-terracotta bg-terracotta text-ivory shadow-sm"
                                : "border-bronze/20 bg-white/75 text-bronze/80 hover:border-terracotta/60"
                            }`}
                          >
                            {chap.pageNo} • {chap.label.split(" ")[0]}
                          </button>
                        );
                      })}
                    </div>

                    {/* Visual Chapter Plate */}
                    <div className="relative overflow-hidden rounded-2xl border border-gold/45 shadow-md">
                      <div className="aspect-[16/10]">
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={activeChapter.id}
                            src={activeChapter.image}
                            alt={activeChapter.label}
                            initial={{ opacity: 0.4, scale: 1.04 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0.4 }}
                            transition={{ duration: 0.35 }}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </AnimatePresence>
                        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
                        <div className="absolute inset-x-4 bottom-3 text-ivory">
                          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-light">
                            {isSearching ? "All Chapters" : activeChapter.pageNo}
                          </span>
                          <p className="font-serif text-xl font-bold">
                            {isSearching
                              ? `Search: "${searchQuery}"`
                              : activeChapter.label}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-bronze/80">
                      {isSearching
                        ? `Showing ${displayedItems.length} matching pure-vegetarian dishes across our entire menu book.`
                        : activeChapter.caption}
                    </p>
                  </div>

                  {/* Page Turn Footer Controls */}
                  <div className="mt-6 flex items-center justify-between border-t border-bronze/15 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        goToPage(pageIdx - 1, true);
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-bronze/25 bg-white/85 px-3.5 py-2 text-xs font-bold text-bronze transition hover:border-terracotta hover:text-terracotta"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Prev Page
                    </button>

                    <div className="flex items-center gap-1.5">
                      {BOOK_CHAPTERS.map((c, i) => (
                        <button
                          key={c.id}
                          type="button"
                          aria-label={`Turn to ${c.label}`}
                          onClick={() => {
                            setSearchQuery("");
                            goToPage(i, true);
                          }}
                          className={`h-2 rounded-full transition-all ${
                            !isSearching && i === pageIdx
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
                        goToPage(pageIdx + 1, true);
                      }}
                      className="inline-flex items-center gap-1 rounded-full bg-obsidian px-3.5 py-2 text-xs font-bold text-gold-light transition hover:bg-terracotta hover:text-ivory"
                    >
                      Next Page
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* CENTER BOOK SPINE SHADOW (Desktop Open Book Gutter) */}
                <div
                  aria-hidden
                  className="pointer-events-none hidden lg:block absolute inset-y-0 left-[41.6667%] z-20 w-7 -translate-x-1/2 bg-gradient-to-r from-transparent via-bronze/20 to-transparent"
                />

                {/* RIGHT BOOK PAGE: 3D Hinged Page-Flip Stage */}
                <div
                  style={{ perspective: "1800px" }}
                  className="relative overflow-hidden bg-[#FFFDF8] p-6 sm:p-8 lg:col-span-7"
                >
                  <AnimatePresence mode="wait" custom={flipDirection}>
                    <motion.div
                      key={isSearching ? "search" : activeChapter.id}
                      custom={flipDirection}
                      initial={{
                        rotateY: flipDirection > 0 ? 55 : -55,
                        opacity: 0,
                      }}
                      animate={{
                        rotateY: 0,
                        opacity: 1,
                      }}
                      exit={{
                        rotateY: flipDirection > 0 ? -55 : 55,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        transformOrigin: "left center",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      {/* Right Page Header */}
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-terracotta/25 pb-3">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-terracotta">
                            {isSearching
                              ? "Menu Search Index"
                              : `${activeChapter.pageNo} of 03`}
                          </span>
                          <h3 className="font-display text-2xl font-bold text-bronze sm:text-3xl">
                            {isSearching
                              ? "Matching Kitchen Dishes"
                              : activeChapter.label}
                          </h3>
                        </div>
                        <span className="text-xs font-semibold text-emerald-herb">
                          100% Pure Veg • {displayedItems.length} Dishes
                        </span>
                      </div>

                      {/* 2-Column Compact Book Page Dish Grid (Zero nested scroll trap) */}
                      <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-0.5 md:grid-cols-2">
                        {displayedItems.map((item) => (
                          <MenuBookRow key={item.id} item={item} />
                        ))}
                        {displayedItems.length === 0 && (
                          <div className="col-span-full py-12 text-center text-sm text-bronze/60">
                            No dishes matched &ldquo;{searchQuery}&rdquo;.
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Heritage3DCaravanBorder />
      <HeritageFrieze flip />
    </section>
  );
}
