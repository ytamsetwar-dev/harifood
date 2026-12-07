"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Flame, MapPin, Pause, Play } from "lucide-react";
import { BRAND_INFO, KITCHEN_PILLARS } from "@/data/menuData";
import { BrandLogo } from "@/components/BrandLogo";
import {
  Heritage3DCaravanBorder,
  HeritageFrieze,
} from "@/components/HeritageFrieze";

gsap.registerPlugin(ScrollTrigger);

const REEL_FRAMES = [
  {
    src: "/images/kitchen-wall.jpg",
    badge: "01 • Sarvashree Nagar Kitchen",
    caption: "Spotless Stainless Bay • Pure Veg Counter",
  },
  {
    src: "/images/hero-thali.jpg",
    badge: "02 • Hot Fulka & Paneer Batch",
    caption: "Fresh Chakki Atta • Zero Reuse Oil",
  },
  {
    src: "/images/south-indian.jpg",
    badge: "03 • Live Butter Tawa Station",
    caption: "Crispy Benne Dosa & Sambar Served Hot",
  },
];

export function KitchenStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [reelIdx, setReelIdx] = useState(0);
  const [reelPaused, setReelPaused] = useState(false);

  useEffect(() => {
    if (reelPaused) return;
    const id = setInterval(() => {
      setReelIdx((prev) => (prev + 1) % REEL_FRAMES.length);
    }, 4000);
    return () => clearInterval(id);
  }, [reelPaused]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".kitchen-pillar-row", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".kitchen-pillar-list",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="kitchen"
      ref={sectionRef}
      className="relative bg-gradient-to-b from-[#FAF1E4] via-[#F4E3CA] to-[#EBD2AE] text-bronze"
    >
      {/* Top Terracotta & Gold Rajasthani Block-Print Frieze */}
      <HeritageFrieze />

      <div className="mx-auto w-full max-w-[1520px] px-4 pt-16 pb-6 sm:px-8 lg:px-12 sm:pt-24">
        {/* Classic Editorial Header (Crisp, Visual-First) */}
        <div className="flex flex-col justify-between gap-5 border-b border-bronze/20 pb-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <BrandLogo variant="light" size={50} showWordmark />
            <h2 className="font-display text-4xl font-bold tracking-tight text-bronze sm:text-5xl">
              Inside Our{" "}
              <span className="text-terracotta italic font-semibold">
                Daily Mega Kitchen
              </span>
            </h2>
            <div className="flex flex-wrap gap-2 text-xs font-bold text-bronze">
              <span className="rounded-full bg-white/75 px-3 py-1 border border-bronze/15">
                Sarvashree Nagar, Nagpur
              </span>
              <span className="rounded-full bg-white/75 px-3 py-1 border border-bronze/15">
                2,000+ Meals Daily
              </span>
              <span className="rounded-full bg-emerald-herb px-3 py-1 text-ivory">
                100% Pure Veg
              </span>
            </div>
          </div>

          <div className="shrink-0 rounded-2xl border border-terracotta/30 bg-white/70 px-4 py-3 text-left md:text-right">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta">
              FSSAI Certified Facility
            </p>
            <p className="mt-1 font-mono text-base font-bold text-bronze">
              Lic. No. {BRAND_INFO.fssai}
            </p>
          </div>
        </div>

        {/* Single 4-Second Live Kitchen Steam Reel + 4 Crisp Visual Trust Cards */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            {/* 4-Second Looping Kitchen Freshness & Steam Reel Card */}
            <div className="overflow-hidden rounded-3xl border-2 border-terracotta/55 bg-[#1B0907] shadow-obsidian">
              <div className="relative aspect-[4/3] sm:aspect-[16/11]">
                {REEL_FRAMES.map((frame, i) => (
                  <img
                    key={frame.src}
                    src={frame.src}
                    alt={frame.caption}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ${
                      i === reelIdx
                        ? "opacity-100 scale-105"
                        : "opacity-0 scale-100 pointer-events-none"
                    }`}
                  />
                ))}

                {/* Pure CSS GPU Rising Hot Steam Wisps */}
                {!reelPaused && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-12 flex justify-evenly"
                  >
                    <span className="animate-kitchen-steam h-16 w-16 rounded-full bg-white/20 blur-xl" />
                    <span className="animate-kitchen-steam-delayed h-20 w-20 rounded-full bg-[#FAF1E4]/20 blur-xl" />
                    <span className="animate-kitchen-steam h-14 w-14 rounded-full bg-white/15 blur-xl" />
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-black/30" />

                {/* Top Live 4s Reel Indicator & Play/Pause */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-obsidian/80 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    4s Kitchen Reel • Live Batch
                  </span>

                  <button
                    type="button"
                    onClick={() => setReelPaused((p) => !p)}
                    aria-label={reelPaused ? "Play Reel" : "Pause Reel"}
                    className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-obsidian/80 px-2.5 py-1 text-[10px] font-bold text-gold-light hover:bg-gold hover:text-obsidian transition"
                  >
                    {reelPaused ? (
                      <>
                        <Play className="h-3 w-3" /> Play
                      </>
                    ) : (
                      <>
                        <Pause className="h-3 w-3" /> Pause
                      </>
                    )}
                  </button>
                </div>

                {/* Reel Frame Progress Dots + Caption */}
                <div className="absolute inset-x-4 bottom-3 space-y-2">
                  <div className="flex gap-1.5">
                    {REEL_FRAMES.map((frame, i) => (
                      <button
                        key={frame.src}
                        type="button"
                        onClick={() => setReelIdx(i)}
                        aria-label={`Show kitchen frame ${i + 1}`}
                        className={`h-1 flex-1 rounded-full transition-all ${
                          i === reelIdx ? "bg-gold" : "bg-white/30"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-ivory">
                    <div>
                      <p className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-saffron-light">
                        <Flame className="h-3 w-3" />
                        {REEL_FRAMES[reelIdx].badge}
                      </p>
                      <p className="font-serif text-base font-bold text-sandstone-light sm:text-lg">
                        {REEL_FRAMES[reelIdx].caption}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-terracotta px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sandstone-light border border-gold/40">
                      <CheckCircle2 className="h-3 w-3" />
                      Real Kitchen
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-bronze/75">
              <MapPin className="h-3.5 w-3.5 text-terracotta" />
              Plot 16, Sarvashree Nagar, Near Ganpati Mandir, Nagpur
            </p>
          </div>

          <div className="kitchen-pillar-list lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {KITCHEN_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="kitchen-pillar-row group rounded-2xl border border-bronze/15 bg-white/75 p-5 shadow-sm transition hover:border-terracotta/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-3xl font-bold text-terracotta/85">
                    0{idx + 1}
                  </span>
                  <span className="rounded-full bg-[#FAF1E4] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-herb border border-emerald-herb/25">
                    {pillar.metric}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-bold text-bronze">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs leading-snug text-bronze/75 line-clamp-2">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3D Camels, Desert & Dhaba Border Above Terracotta Frieze */}
      <div className="mt-8">
        <Heritage3DCaravanBorder />
        <HeritageFrieze flip />
      </div>
    </section>
  );
}
