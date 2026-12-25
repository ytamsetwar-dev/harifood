"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Crown, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { BRAND_INFO } from "@/data/menuData";

interface ShowcaseSlide {
  id: string;
  tabTarget: "banquets" | "short" | "snacks" | "trays";
  label: string;
  title: string;
  priceTag: string;
  image: string;
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: "banquets",
    tabTarget: "banquets",
    label: "Grand Weddings",
    title: "500–1,500+ Plate Royal Banquets",
    priceTag: "From ₹1.5L • +10% Buffer Free",
    image: "/images/grand-catering.jpg",
  },
  {
    id: "short",
    tabTarget: "short",
    label: "Short Party",
    title: "10 Curated Party Combos (15–100 Pax)",
    priceTag: "₹10,000 – ₹28,000 Fixed",
    image: "/images/hero-banner-4k.jpg",
  },
  {
    id: "snacks",
    tabTarget: "snacks",
    label: "Live Snacks",
    title: "Hi-Tea & Breakfast (25–200 Pax)",
    priceTag: "₹200 – ₹250 / Person",
    image: "/images/south-indian.jpg",
  },
  {
    id: "trays",
    tabTarget: "trays",
    label: "Box Trays",
    title: "9 Box-Packed Executive Veg Trays",
    priceTag: "₹120 – ₹360 / Tray",
    image: "/images/hero-thali.jpg",
  },
];

export function Hero3DStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window === "undefined" ||
      window.innerWidth < 1024 ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 10 });
  };

  const activeSlide = SHOWCASE_SLIDES[activeIdx];

  const jumpToMenuTab = (tab: ShowcaseSlide["tabTarget"]) => {
    window.dispatchEvent(new CustomEvent("select-menu-tab", { detail: tab }));
    document
      .getElementById("catering-menus")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0C0A09] text-[#FAF8F4] py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle Ambient Gold Aura (Zero CPU blur cost) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(214,176,106,0.14)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Left: Instant Hari Om Caterers + Best Catering in Nagpur Above-the-Fold */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex flex-wrap items-center gap-5 border-b border-[#C9A050]/25 pb-4">
            <img
              src="/images/hariom-logo-white.png"
              alt="Hari Om Caterers Logo"
              style={{
                filter:
                  "drop-shadow(0 2px 0 rgba(201,160,80,0.8)) drop-shadow(0 4px 0 rgba(0,0,0,0.95)) drop-shadow(0 10px 20px rgba(0,0,0,0.75))",
              }}
              className="h-24 w-auto shrink-0 object-contain sm:h-28 lg:h-32 transition-transform duration-300 [transform:perspective(600px)_rotateX(5deg)] hover:[transform:perspective(600px)_rotateX(0deg)_scale(1.04)]"
            />
            <div className="leading-tight border-l border-[#C9A050]/30 pl-4">
              <p className="font-display text-base font-bold text-[#FAF8F4] sm:text-lg">
                Hari Om Caterers
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E5C585]">
                Hari Food Hospitality • Nagpur
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>100% Pure Veg • FSSAI {BRAND_INFO.fssai}</span>
              </p>
            </div>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#FAF8F4] sm:text-5xl xl:text-[4rem]">
            <span className="gold-text-gradient">Hari Om Caterers</span>
            <span className="mt-1.5 block text-[0.74em] font-semibold text-[#FAF8F4]">
              Best{" "}
              <span className="italic text-[#E5C585]">Caterers in Nagpur</span>
              <span className="mt-1 block text-[0.66em] font-medium text-[#FAF8F4]/85">
                100% Pure-Veg Wedding &amp; Event Catering Services
              </span>
            </span>
          </h1>

          <p className="max-w-lg text-sm font-medium text-[#FAF8F4]/80 sm:text-base">
            Best pure-veg caterers in{" "}
            <span className="font-semibold text-[#E5C585]">Nagpur</span> for
            weddings, short party combos, live snacks &amp; box trays by{" "}
            <strong className="text-[#FAF8F4]">
              Hari Om Caterers (Hari Food Hospitality)
            </strong>
            .
          </p>

          {/* 3 Clean Architectural Credibility Metrics */}
          <div className="grid grid-cols-3 gap-4 border-y border-[#C9A050]/15 py-4 max-w-md">
            <div>
              <span className="block font-display text-xl font-bold text-[#E5C585] sm:text-2xl">
                15–1,500+
              </span>
              <span className="text-[11px] text-[#FAF8F4]/60">
                Guests Capacity
              </span>
            </div>
            <div className="border-x border-[#C9A050]/15 px-3">
              <span className="block font-display text-xl font-bold text-[#E5C585] sm:text-2xl">
                +10%
              </span>
              <span className="text-[11px] text-[#FAF8F4]/60">
                Free Food Buffer
              </span>
            </div>
            <div>
              <span className="block font-display text-xl font-bold text-[#E5C585] sm:text-2xl">
                4.9 ★
              </span>
              <span className="text-[11px] text-[#FAF8F4]/60">
                420+ Nagpur Events
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <a
              href="#catering-calculator"
              className="group inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 text-xs sm:text-sm font-bold text-[#0C0A09] shadow-gold transition hover:brightness-105"
            >
              Design Buffet &amp; Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#catering-menus"
              className="inline-flex items-center gap-2 rounded-full border border-[#C9A050]/45 px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#FAF8F4] transition hover:border-[#C9A050] hover:text-[#E5C585]"
            >
              Explore Full Menus ↓
            </a>
          </div>

          <div className="pt-1 text-xs text-[#FAF8F4]/65">
            <a
              href={`tel:${BRAND_INFO.primaryPhone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#E5C585] hover:underline"
            >
              <Phone className="h-3.5 w-3.5" />
              Direct Desk: {BRAND_INFO.primaryPhone} ({BRAND_INFO.managingDirector})
            </a>
          </div>
        </div>

        {/* Right: 60fps 3D Parallax Perspective Banquet Stage */}
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            setPaused(false);
            setTilt({ rx: 0, ry: 0 });
          }}
          style={{ perspective: "1400px" }}
          className="lg:col-span-6 space-y-4"
        >
          <div
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
              transformStyle: "preserve-3d",
            }}
            className="animate-float-3d relative rounded-3xl border border-[#C9A050]/35 bg-[#180C08] p-2.5 shadow-[0_34px_80px_rgba(0,0,0,0.65)]"
          >
            {/* Elevated 3D Top Right Floating Crown Pill */}
            <div
              style={{ transform: "translateZ(34px)" }}
              className="pointer-events-none absolute -top-3.5 right-6 z-20 hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#C9A050]/65 bg-[#0C0A09] px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#E5C585] shadow-gold"
            >
              <Crown className="h-3.5 w-3.5 text-[#C9A050]" />
              Nagpur&apos;s Pure-Veg Event Experts
            </div>

            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0.35, rotateY: 16, scale: 1.03 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0.35, rotateY: -16, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09]/90 via-transparent to-black/20" />
                  <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#C9A050]">
                        <Sparkles className="h-3 w-3" />
                        {activeSlide.label}
                      </span>
                      <p className="font-serif text-lg font-bold text-[#FAF8F4] sm:text-xl">
                        {activeSlide.title}
                      </p>
                      <p className="text-xs font-semibold text-[#E5C585]">
                        {activeSlide.priceTag}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToMenuTab(activeSlide.tabTarget)}
                      className="rounded-full bg-gold-gradient px-4 py-2 text-[11px] font-bold text-[#0C0A09] shadow-gold hover:brightness-105"
                    >
                      Open Menu →
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* 4-Pill Interactive 3D Showcase Switcher */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SHOWCASE_SLIDES.map((s, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-xl border px-3 py-2 text-left transition ${
                    active
                      ? "border-[#C9A050] bg-[#1E0F0A] text-[#E5C585] shadow-sm"
                      : "border-white/10 bg-[#0C0A09] text-[#FAF8F4]/65 hover:border-[#C9A050]/45"
                  }`}
                >
                  <span className="block text-[11px] font-bold truncate">
                    {s.label}
                  </span>
                  <span className="block text-[9.5px] opacity-75 truncate">
                    {s.priceTag.split("•")[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
