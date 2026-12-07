"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Camera, Expand, MapPin, X } from "lucide-react";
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
  const [lightboxItem, setLightboxItem] = useState<GalleryExhibit | null>(null);

  const visibleItems = GALLERY_EXHIBITS.filter(
    (item) => filter === "all" || item.category === filter
  );

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-gradient-to-b from-[#3A100B] via-[#270A07] to-[#1D0705] pt-20 text-ivory sm:pt-28"
    >
      {/* Zero-Cost CSS Sandstone Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[8%] top-20 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(228,186,134,0.14)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto w-full max-w-[1520px] px-4 pb-20 sm:px-8 lg:px-12 space-y-10">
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
            <p className="max-w-xl text-sm leading-relaxed text-sandstone-light/75 sm:text-base">
              A curated architectural glimpse into our Sarvashree Nagar Daily
              Mega Kitchen, hand-painted heritage mural, and grand party spreads.
            </p>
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
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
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

        {/* Asymmetric 3D Bento Architectural Showcase (NOT a boring photo album!) */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-12 md:auto-rows-[220px]"
        >
          {visibleItems.map((item, idx) => {
            const spanClass =
              item.aspect === "wide"
                ? "md:col-span-7 md:row-span-2"
                : item.aspect === "tall"
                  ? "md:col-span-5 md:row-span-2"
                  : idx % 2 === 0
                    ? "md:col-span-6 md:row-span-1 min-h-[240px]"
                    : "md:col-span-6 md:row-span-1 min-h-[240px]";

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={spanClass}
              >
                <Tilt3DCard
                  maxTilt={4}
                  className="group relative h-full min-h-[240px] w-full cursor-pointer overflow-hidden rounded-[1.75rem] border border-gold/30 bg-[#180504] shadow-obsidian"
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

                    {/* Top Floating Tag + Expand */}
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-gold/40 bg-[#180504]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-light backdrop-blur-md">
                        {item.tag}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-[#180504]/75 text-gold-light opacity-80 transition group-hover:scale-110 group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    {/* Bottom Editorial Caption */}
                    <div className="absolute inset-x-5 bottom-5">
                      <p className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest text-saffron-light">
                        <MapPin className="h-3 w-3" />
                        {item.locationNote}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-bold text-ivory sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 max-w-lg text-xs text-sandstone-light/80">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Fullscreen Exhibition Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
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
