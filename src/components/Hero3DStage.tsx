"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChefHat,
  Crown,
  Phone,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { BRAND_INFO } from "@/data/menuData";
import { BrandLogo } from "@/components/BrandLogo";
import { dispatchWhatsAppLead, formatINR } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger);

interface OrbitDish {
  id: string;
  title: string;
  shortName: string;
  subtitle: string;
  priceLabel: string;
  href: string;
  image: string;
  thumb: string;
  tag: string;
}

export function Hero3DStage() {
  const stageRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const [activeDishIdx, setActiveDishIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isPaused, setIsPaused] = useState(false);

  const orbitDishes: OrbitDish[] = [
    {
      id: "grand-catering",
      title: "Royal Wedding & Banquet Feast",
      shortName: "500–1500+ Plates",
      subtitle: "Basic • Standard • Platinum | +10% Extra Buffer Free",
      priceLabel: "From ₹1.5L",
      href: "#catering",
      image: "/images/grand-catering.jpg",
      thumb: "/images/thumbs/grand-catering.jpg",
      tag: "Most Booked",
    },
    {
      id: "short-party-menu",
      title: "Short Party Combos (15–100 Pax)",
      shortName: "Short Menu",
      subtitle: "10 Signature Menus • Birthdays, Anniversaries & Poojas",
      priceLabel: "From ₹10k",
      href: "#short-snacks-menus",
      image: "/images/hero-banner-4k.jpg",
      thumb: "/images/thumbs/hero-banner-4k.jpg",
      tag: "15–100 Guests",
    },
    {
      id: "snacks-catering",
      title: "Live Snacks & Hi-Tea Catering",
      shortName: "Snacks ₹200+",
      subtitle: "25–200 Pax • Mineral Water Bottles Complimentary",
      priceLabel: "₹200–₹250/pax",
      href: "#short-snacks-menus",
      image: "/images/south-indian.jpg",
      thumb: "/images/thumbs/south-indian.jpg",
      tag: "Corporate & Hi-Tea",
    },
    {
      id: "executive-trays",
      title: "Box-Packed Executive Veg Trays",
      shortName: "Veg Trays",
      subtitle: "Special, Vardhadi, Diet & Upavas Trays (9 Variants)",
      priceLabel: "From ₹120",
      href: "#short-snacks-menus",
      image: "/images/hero-thali.jpg",
      thumb: "/images/thumbs/hero-thali.jpg",
      tag: "Meetings & Bulk",
    },
  ];

  // Auto-cycle spotlight platter cleanly
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveDishIdx((prev) => (prev + 1) % orbitDishes.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [isPaused, orbitDishes.length]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 1024;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-editorial-in", {
        y: 14,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "all",
      });

      // Only run continuous scroll parallax on desktop to keep mobile 60fps
      if (!isMobile && bgParallaxRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: 14,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (
      typeof window !== "undefined" &&
      (window.innerWidth < 1024 ||
        window.matchMedia("(pointer: coarse)").matches)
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

  const handleCateringPriorityLead = () => {
    void dispatchWhatsAppLead({
      leadType: "catering",
      estimatedValue: 180000,
      details: "Priority Catering Inquiry from Nagpur Homepage Hero",
      source: "catering_hero_cta",
      message: `Namaste *${BRAND_INFO.cateringBrandName}* (${BRAND_INFO.name}) / Nikhil Sir! 🙏\nI want to check availability and book Pure-Veg Catering in Nagpur.\nPlease share packages & live buffet details!`,
    });
  };

  // Avoid unused import lint warning on formatINR if not needed directly
  void formatINR;

  const activeDish = orbitDishes[activeDishIdx];

  return (
    <section
      id="top"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="relative overflow-hidden bg-obsidian text-ivory py-12 sm:py-16 lg:min-h-[86vh] lg:flex lg:items-center"
    >
      {/* Full-Bleed 4K Editorial Culinary Banner Backdrop */}
      <div
        ref={bgParallaxRef}
        aria-hidden
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/hero-banner-4k.jpg"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/90 to-obsidian/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/70" />
      </div>

      {/* Zero-Cost CSS Radial Gold Halo (No Heavy GPU Blur Filter) */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[8%] top-[15%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(200,157,84,0.2)_0%,transparent_68%)]"
      />

      <div className="relative mx-auto grid w-full max-w-[1520px] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Left: Clean Catering-First Luxury Editorial Typography */}
        <div className="lg:col-span-6 space-y-6">
          <div className="hero-editorial-in flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light sm:text-xs">
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>
              100% Pure Veg Catering • FSSAI {BRAND_INFO.fssai} • Nagpur
            </span>
          </div>

          <h1 className="hero-editorial-in font-display text-4xl font-bold leading-[1.06] tracking-tight text-ivory sm:text-6xl xl:text-[4.1rem]">
            Best Pure-Veg{" "}
            <span className="gold-text-gradient italic font-semibold">
              Catering Services
            </span>{" "}
            in Nagpur.
          </h1>

          <div className="hero-editorial-in flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full border border-gold/35 bg-obsidian-card px-3 py-1 text-gold-light">
              15 – 1,500+ Guests
            </span>
            <span className="rounded-full border border-emerald-400/35 bg-emerald-herb/20 px-3 py-1 text-emerald-300">
              Live Chaat &amp; Dosa Stalls
            </span>
            <span className="rounded-full border border-saffron/35 bg-saffron/15 px-3 py-1 text-saffron-light">
              +10% Extra Buffer Free (500+)
            </span>
          </div>

          {/* Clean Hairline Event Highlight Banner */}
          <div className="hero-editorial-in border-l-2 border-gold pl-4 py-1">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-saffron-light">
              <Crown className="h-3.5 w-3.5" />
              {BRAND_INFO.cateringBrandName} • Turnkey Nagpur Celebrations
            </p>
            <p className="mt-1 font-serif text-xl font-semibold text-ivory sm:text-2xl">
              Weddings, Short Menus (₹10k+), Snacks (₹200+) &amp; Corporate Events
            </p>
          </div>

          {/* Primary Catering CTAs + Dedicated Tiffin Link */}
          <div className="hero-editorial-in flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#catering-visualizer"
              className="group inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 text-xs sm:text-sm font-bold text-obsidian shadow-gold transition duration-300 hover:scale-[1.03]"
            >
              Design Live Buffet &amp; Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#short-snacks-menus"
              className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-[#260D09] px-5 py-3.5 text-xs sm:text-sm font-semibold text-gold-light transition hover:border-gold hover:bg-gold/15"
            >
              <Sparkles className="h-4 w-4 text-saffron-light" />
              Short &amp; Snacks Menus
            </a>

            <Link
              href="/tiffin"
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 bg-obsidian/80 px-4 py-3 text-xs font-semibold text-ivory/90 transition hover:border-gold hover:text-gold-light"
            >
              <UtensilsCrossed className="h-3.5 w-3.5 text-gold" />
              Daily Tiffin &amp; Menu Book →
            </Link>
          </div>

          <div className="hero-editorial-in flex flex-wrap items-center gap-4 pt-1 text-xs text-ivory/70">
            <button
              type="button"
              onClick={handleCateringPriorityLead}
              className="inline-flex items-center gap-1.5 font-semibold text-gold-light hover:underline"
            >
              <ChefHat className="h-3.5 w-3.5 text-saffron" />
              Check Wedding Date with {BRAND_INFO.managingDirector}
            </button>
            <span>•</span>
            <a
              href={`tel:${BRAND_INFO.primaryPhone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-gold-light"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              {BRAND_INFO.primaryPhone}
            </a>
          </div>
        </div>

        {/* Right: Clean, Non-Overlapping 3D Revolving Dish Showcase */}
        <div
          className="lg:col-span-6 perspective-stage"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
              transformStyle: "preserve-3d",
            }}
            className="relative mx-auto flex max-w-lg flex-col items-center gap-5"
          >
            {/* Centerpiece 3D Rotating Platter */}
            <div className="relative flex items-center justify-center">
              {/* Subtle Static Architectural Gold Ring */}
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-4 rounded-full border border-dashed border-gold/35"
              />

              {/* Floating Official Brand Seal (Positioned cleanly outside plate text) */}
              <div className="pointer-events-none absolute -left-2 -top-2 z-20 sm:-left-4 sm:-top-3">
                <BrandLogo variant="dark" size={58} showWordmark={false} />
              </div>

              <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-gold/80 bg-obsidian shadow-[0_24px_70px_rgba(200,157,84,0.28)] sm:h-80 sm:w-80">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDish.id}
                    initial={{ opacity: 0, scale: 0.9, rotateY: 28 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={{ opacity: 0, scale: 0.92, rotateY: -28 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <img
                      src={activeDish.image}
                      alt={activeDish.title}
                      fetchPriority="high"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/20" />
                    <span className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/50 bg-obsidian/90 px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest text-gold-light">
                      {activeDish.tag}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Clean Non-Overlapping 4-Plate Thumbnail Strip */}
            <div className="grid w-full max-w-md grid-cols-4 gap-2.5 px-2">
              {orbitDishes.map((dish, idx) => {
                const isActive = idx === activeDishIdx;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => setActiveDishIdx(idx)}
                    className={`group flex flex-col items-center gap-1.5 rounded-2xl border p-2 transition ${
                      isActive
                        ? "border-gold bg-gold/15 shadow-gold"
                        : "border-ivory/15 bg-obsidian-card/85 hover:border-gold/50"
                    }`}
                  >
                    <div
                      className={`h-12 w-12 overflow-hidden rounded-full border transition-transform duration-300 sm:h-14 sm:w-14 ${
                        isActive
                          ? "scale-105 border-gold"
                          : "border-gold/30 group-hover:scale-105"
                      }`}
                    >
                      <img
                        src={dish.thumb}
                        alt={dish.shortName}
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span
                      className={`text-[10px] font-bold leading-tight text-center ${
                        isActive ? "text-gold-light" : "text-ivory/75"
                      }`}
                    >
                      {dish.shortName}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Spotlight Dish Caption & 1-Tap Action */}
            <motion.div
              key={activeDish.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="flex w-full max-w-md items-center justify-between gap-3 rounded-2xl border border-gold/35 bg-obsidian-card/95 px-4 py-3.5 shadow-obsidian"
            >
              <div className="min-w-0">
                <p className="font-serif text-base font-bold text-ivory truncate sm:text-lg">
                  {activeDish.title}
                </p>
                <p className="text-[11px] text-ivory/65 truncate">
                  {activeDish.subtitle}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2.5">
                <span className="font-display text-sm font-bold text-gold-light sm:text-base">
                  {activeDish.priceLabel}
                </span>
                <a
                  href={activeDish.href}
                  className="rounded-full bg-gold px-3.5 py-1.5 text-xs font-bold text-obsidian transition hover:bg-gold-light"
                >
                  Explore →
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
