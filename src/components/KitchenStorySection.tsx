"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, MapPin } from "lucide-react";
import { BRAND_INFO, KITCHEN_PILLARS } from "@/data/menuData";
import { BrandLogo } from "@/components/BrandLogo";
import {
  Heritage3DCaravanBorder,
  HeritageFrieze,
} from "@/components/HeritageFrieze";

gsap.registerPlugin(ScrollTrigger);

export function KitchenStorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 1024;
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

      if (!isMobile) {
        gsap.fromTo(
          ".kitchen-editorial-photo",
          { scale: 1.06, y: 16 },
          {
            scale: 1,
            y: -10,
            ease: "none",
            scrollTrigger: {
              trigger: ".kitchen-editorial-photo",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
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
        {/* Classic Editorial Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-bronze/20 pb-10 md:flex-row md:items-end">
          <div className="space-y-4">
            <BrandLogo variant="light" size={54} showWordmark />
            <h2 className="font-display text-4xl font-bold tracking-tight text-bronze sm:text-5xl">
              Inside Our{" "}
              <span className="text-terracotta italic font-semibold">
                Daily Mega Kitchen
              </span>
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-bronze/80 sm:text-base">
              Built in Sarvashree Nagar, Nagpur with royal Indian hospitality
              warmth and zero-compromise hygiene. Every meal passes our four
              sacred culinary standards.
            </p>
          </div>

          <div className="shrink-0 rounded-2xl border border-terracotta/30 bg-white/60 px-4 py-3 text-left backdrop-blur-sm md:text-right">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta">
              FSSAI Certified Facility
            </p>
            <p className="mt-1 font-mono text-base font-bold text-bronze">
              Lic. No. {BRAND_INFO.fssai}
            </p>
          </div>
        </div>

        {/* Architectural Split: Real Kitchen Wall Mural + Mega Kitchen + Numbered List */}
        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            {/* Actual Sarvashree Nagar Daily Mega Kitchen & LED Heritage Counter */}
            <div className="overflow-hidden rounded-3xl border-2 border-terracotta/50 bg-terracotta-dark shadow-obsidian">
              <div className="relative aspect-[4/3] sm:aspect-[16/11]">
                <img
                  src="/images/kitchen-wall.jpg"
                  alt="Hari Food Hospitality Actual Daily Mega Kitchen and Counter in Sarvashree Nagar Nagpur"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2 text-ivory">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sandstone-light">
                    <MapPin className="h-3.5 w-3.5 text-saffron" />
                    Our Real Daily Mega Kitchen • Sarvashree Nagar, Nagpur
                  </span>
                  <span className="rounded-full bg-terracotta px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sandstone-light border border-gold/40">
                    Real Kitchen
                  </span>
                </div>
              </div>
            </div>

            {/* Spotless Commercial Kitchen Visual */}
            <div className="overflow-hidden rounded-[2rem] border border-bronze/20 shadow-obsidian">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src="/images/mega-kitchen.jpg"
                  alt="Hari Food Hospitality Hygienic Stainless Steel Daily Mega Kitchen"
                  loading="lazy"
                  decoding="async"
                  className="kitchen-editorial-photo h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                <div className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-3 text-ivory">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-light">
                      Daily Capacity • 2,000+ Meals
                    </p>
                    <p className="font-serif text-xl font-bold sm:text-2xl">
                      Stainless Steel • Pure Sunflower Oil
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-herb px-3 py-1 text-[11px] font-bold text-ivory">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    100% Pure Veg
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="kitchen-pillar-list lg:col-span-6 divide-y divide-bronze/15">
            {KITCHEN_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="kitchen-pillar-row group flex items-start gap-5 py-6 first:pt-0 last:pb-0"
              >
                <span className="font-display text-3xl font-bold text-terracotta/80 transition-colors group-hover:text-saffron">
                  0{idx + 1}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl font-bold text-bronze">
                      {pillar.title}
                    </h3>
                    <span className="rounded-full bg-white/60 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-herb border border-emerald-herb/25">
                      {pillar.metric}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-bronze/80">
                    {pillar.description}
                  </p>
                </div>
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
