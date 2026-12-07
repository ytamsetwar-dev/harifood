"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  X,
} from "lucide-react";
import { GALLERY_EXHIBITS, GalleryExhibit } from "@/data/galleryData";
import { Tilt3DCard } from "@/components/Tilt3DCard";

type FilterKey = "all" | "kitchen" | "dishes" | "catering";

const FILTERS: { id: FilterKey; label: string }[] = [
  { id: "all", label: "All Highlights" },
  { id: "kitchen", label: "Inside Our Kitchen" },
  { id: "dishes", label: "Signature Dishes" },
  { id: "catering", label: "Hari Food Caterers" },
];

export function ModernGalleryShowcase({
  isFullPage = false,
}: {
  isFullPage?: boolean;
}) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryExhibit | null>(null);

  const visibleItems = GALLERY_EXHIBITS.filter(
    (item) => filter === "all" || item.category === filter
  );

  const safeSpotlight =
    visibleItems[spotlightIdx % Math.max(1, visibleItems.length)] ??
    GALLERY_EXHIBITS[0];

  const stepSpotlight = (delta: number) => {
    setSpotlightIdx(
      (prev) => (prev + delta + visibleItems.length) % visibleItems.length
    );
  };

  // Duplicate list for seamless 50% CSS marquee loop
  const marqueeTrack = [...visibleItems, ...visibleItems];

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-gradient-to-b from-[#3A100B] via-[#270A07] to-[#1D0705] pt-20 pb-20 text-ivory sm:pt-28"
    >
      {/* Zero-Cost CSS Sandstone Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[8%] top-20 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(228,186,134,0.14)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto w-full max-w-[1520px] px-4 sm:px-8 lg:px-12 space-y-10">
        {/* Editorial Exhibition Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-gold/20 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-sandstone">
              <Camera className="h-3.5 w-3.5 text-saffron-light" />
              Visual Exhibition • Real Kitchen &amp; Events
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tight text-ivory sm:text-5xl">
              Crafted Spaces &amp;{" "}
              <span className="gold-text-gradient italic font-semibold">
                Culinary Moments
              </span>
            </h2>
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-sandstone-light/85">
              <span className="rounded-full border border-gold/25 bg-[#200806] px-3 py-1">
                Sarvashree Nagar Kitchen
              </span>
              <span className="rounded-full border border-gold/25 bg-[#200806] px-3 py-1">
                Signature Platters
              </span>
              <span className="rounded-full border border-gold/25 bg-[#200806] px-3 py-1">
                1,500+ Plate Banquets
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!isFullPage && (
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-3 text-xs font-bold text-obsidian shadow-gold transition hover:scale-105"
              >
                Explore Full Gallery Page
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>

        {/* Modern Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFilter(f.id);
                    setSpotlightIdx(0);
                  }}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                    active
                      ? "border-gold bg-gold text-obsidian shadow-sm"
                      : "border-gold/25 bg-[#200806] text-sandstone-light/80 hover:border-gold/60"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepSpotlight(-1)}
              aria-label="Previous gallery highlight"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 bg-[#200806] text-gold-light transition hover:bg-gold hover:text-obsidian"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => stepSpotlight(1)}
              aria-label="Next gallery highlight"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 bg-[#200806] text-gold-light transition hover:bg-gold hover:text-obsidian"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 1. Cinema Spotlight Frame (Zero Gaps, Interactive Feature) */}
        <Tilt3DCard
          maxTilt={3}
          className="gold-shimmer-border overflow-hidden rounded-[2rem] bg-[#180504] shadow-obsidian"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setLightboxItem(safeSpotlight)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  setLightboxItem(safeSpotlight);
                }
              }}
              className="group relative aspect-[16/10] cursor-pointer overflow-hidden lg:col-span-8 lg:aspect-[16/9]"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={safeSpotlight.id}
                  src={safeSpotlight.image}
                  alt={safeSpotlight.title}
                  initial={{ opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.35 }}
                  decoding="async"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#180504]/80 via-transparent to-transparent" />
              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-[#180504]/80 text-gold-light transition group-hover:scale-110">
                <Expand className="h-4 w-4" />
              </span>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4 bg-gradient-to-b from-[#230906] to-[#180504]">
              <div className="space-y-3">
                <span className="inline-flex rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-gold-light">
                  {safeSpotlight.tag}
                </span>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-saffron-light ml-2">
                  <MapPin className="h-3.5 w-3.5" />
                  {safeSpotlight.locationNote}
                </p>
                <h3 className="font-serif text-2xl font-bold text-ivory sm:text-3xl">
                  {safeSpotlight.title}
                </h3>
                <p className="text-xs leading-relaxed text-sandstone-light/80 sm:text-sm">
                  {safeSpotlight.subtitle}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-gold/20 pt-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ivory/55">
                  Hover filmstrip to pause
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxItem(safeSpotlight)}
                  className="rounded-full bg-gold-gradient px-4 py-2 text-xs font-bold text-obsidian shadow-gold"
                >
                  View Fullscreen
                </button>
              </div>
            </div>
          </div>
        </Tilt3DCard>
      </div>

      {/* 2. Ultra-Smooth 60fps CSS Auto-Scrolling Exhibition Filmstrip (Full Width) */}
      <div className="gallery-marquee-wrap relative mt-8 w-full overflow-hidden py-2">
        <div className="animate-gallery-marquee flex w-max gap-4 px-4">
          {marqueeTrack.map((item, idx) => {
            const isSpotlighted = item.id === safeSpotlight.id;
            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => {
                  const found = visibleItems.findIndex((v) => v.id === item.id);
                  if (found >= 0) setSpotlightIdx(found);
                  setLightboxItem(item);
                }}
                className={`group relative h-52 w-72 shrink-0 overflow-hidden rounded-3xl border text-left transition-transform duration-300 hover:-translate-y-1.5 sm:h-64 sm:w-96 ${
                  isSpotlighted
                    ? "border-gold shadow-gold"
                    : "border-gold/25 hover:border-gold"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#180504] via-[#180504]/25 to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-full border border-gold/40 bg-[#180504]/85 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-gold-light">
                  {item.tag}
                </span>
                <div className="absolute inset-x-4 bottom-4">
                  <p className="font-serif text-lg font-bold text-ivory line-clamp-1">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-sandstone-light/75 line-clamp-1">
                    {item.locationNote}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Full Page Balanced Zero-Gap Grid (Only on /gallery) */}
      {isFullPage && (
        <div className="mx-auto mt-12 w-full max-w-[1520px] px-4 sm:px-8 lg:px-12">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-gold-light">
            Complete Exhibition Collection
          </p>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            {visibleItems.map((item, idx) => {
              // Strictly balanced 12-column rows (7+5, 6+6, 5+7) -> Zero empty gaps!
              const rowPair = idx % 4;
              const colSpan =
                rowPair === 0
                  ? "md:col-span-7"
                  : rowPair === 1
                    ? "md:col-span-5"
                    : "md:col-span-6";

              return (
                <div key={`grid-${item.id}`} className={colSpan}>
                  <Tilt3DCard
                    maxTilt={4}
                    className="group relative h-72 w-full cursor-pointer overflow-hidden rounded-3xl border border-gold/30 bg-[#180504] shadow-obsidian sm:h-80"
                  >
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setLightboxItem(item)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          setLightboxItem(item);
                        }
                      }}
                      className="relative h-full w-full"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#180504] via-[#180504]/25 to-transparent" />
                      <div className="absolute inset-x-5 bottom-5">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gold-light">
                          {item.tag} • {item.locationNote}
                        </span>
                        <h3 className="mt-1 font-serif text-xl font-bold text-ivory">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-sandstone-light/80 line-clamp-2">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  </Tilt3DCard>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Fullscreen Exhibition Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-gold/45 bg-[#1D0705] shadow-obsidian"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close Gallery Preview"
                className="absolute right-4 top-4 z-10 rounded-full border border-gold/40 bg-black/70 p-2 text-ivory hover:border-gold"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="aspect-[16/10] w-full bg-black">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="p-6 text-ivory">
                <span className="text-[11px] font-bold uppercase tracking-widest text-gold-light">
                  {lightboxItem.tag} • {lightboxItem.locationNote}
                </span>
                <h3 className="mt-1 font-serif text-2xl font-bold">
                  {lightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-sandstone-light/80">
                  {lightboxItem.subtitle}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
