"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChefHat,
  Phone,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { BRAND_INFO } from "@/data/menuData";
import { BrandLogo } from "@/components/BrandLogo";
import { useStore } from "@/context/StoreContext";
import { dispatchWhatsAppLead, formatINR } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger);

interface OrbitDish {
  id: string;
  title: string;
  shortName: string;
  subtitle: string;
  price: number;
  image: string;
  thumb: string;
  tag: string;
}

export function Hero3DStage() {
  const stageRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const { kitchenSettings, addToCart, setWaiterBotOpen } = useStore();
  const [activeDishIdx, setActiveDishIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isPaused, setIsPaused] = useState(false);

  const orbitDishes: OrbitDish[] = [
    {
      id: "royal-thali",
      title: "Deluxe Paneer & Sweet Thali",
      shortName: "Deluxe Thali",
      subtitle: "Paneer Sabzi • Dal Makhani • Pulao • 4 Butter Roti • Sweet",
      price: kitchenSettings.deluxeThaliPrice,
      image: "/images/hero-thali.jpg",
      thumb: "/images/thumbs/hero-thali.jpg",
      tag: "Chef's Signature",
    },
    {
      id: "south-indian",
      title: "Crispy Benne & Masala Dosa",
      shortName: "Benne Dosa",
      subtitle: "White Butter • Drumstick Sambar • Fresh Coconut Chutney",
      price: 70,
      image: "/images/south-indian.jpg",
      thumb: "/images/thumbs/south-indian.jpg",
      tag: "South Indian Live",
    },
    {
      id: "mega-kitchen",
      title: "Standard Daily Tiffin Box",
      shortName: "Daily Tiffin",
      subtitle: "2 Seasonal Sabzi • Dal Fry • Jeera Rice • 4 Chakki Fulkas",
      price: kitchenSettings.standardThaliPrice,
      image: "/images/mega-kitchen.jpg",
      thumb: "/images/thumbs/mega-kitchen.jpg",
      tag: "Pure Sunflower Oil",
    },
    {
      id: "grand-catering",
      title: "Royal Wedding & Banquet Feast",
      shortName: "Royal Banquet",
      subtitle: "25 to 1,500+ Plates • +10% Complimentary Extra Food Buffer",
      price: 150000,
      image: "/images/grand-catering.jpg",
      thumb: "/images/thumbs/grand-catering.jpg",
      tag: "500–1000+ Plates",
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
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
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

  const handleTrialBook = () => {
    void dispatchWhatsAppLead({
      leadType: "tiffin",
      estimatedValue: kitchenSettings.trialThaliPrice,
      details: `First-Time Student / PG Trial Meal (₹${kitchenSettings.trialThaliPrice})`,
      source: "hero_cta",
      message: `Namaste Hari Food Hospitality! 🙏\nI would like to book the *First-Time Student / PG Trial Meal (₹${kitchenSettings.trialThaliPrice})*.\nToday's Special: ${kitchenSettings.todaySpecialTitle}\nPlease share delivery confirmation.`,
    });
  };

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
        {/* Left: Clean Classic Luxury Editorial Typography */}
        <div className="lg:col-span-6 space-y-6">
          <div className="hero-editorial-in flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light sm:text-xs">
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>100% Pure Veg • FSSAI {BRAND_INFO.fssai} • Nagpur</span>
          </div>

          <h1 className="hero-editorial-in font-display text-4xl font-bold leading-[1.08] tracking-tight text-ivory sm:text-6xl xl:text-[4.15rem]">
            Pure-Veg{" "}
            <span className="gold-text-gradient italic font-semibold">
              Daily Mega Kitchen
            </span>{" "}
            &amp; Royal Catering.
          </h1>

          <div className="hero-editorial-in flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full border border-gold/35 bg-obsidian-card px-3 py-1 text-gold-light">
              ₹{kitchenSettings.standardThaliPrice} Daily Tiffin
            </span>
            <span className="rounded-full border border-emerald-400/35 bg-emerald-herb/20 px-3 py-1 text-emerald-300">
              Pure Sunflower Oil &amp; Chakki Atta
            </span>
            <span className="rounded-full border border-saffron/35 bg-saffron/15 px-3 py-1 text-saffron-light">
              25 – 1,500+ Plate Catering
            </span>
          </div>

          {/* Clean Hairline Today's Special Banner */}
          <div className="hero-editorial-in border-l-2 border-gold pl-4 py-1">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-saffron-light">
              <Sparkles className="h-3.5 w-3.5" />
              Today&apos;s Kitchen Special
            </p>
            <p className="mt-1 font-serif text-xl font-semibold text-ivory sm:text-2xl">
              {kitchenSettings.todaySpecialTitle}
            </p>
          </div>

          {/* Primary Clean CTAs */}
          <div className="hero-editorial-in flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleTrialBook}
              className="group inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 text-xs sm:text-sm font-bold text-obsidian shadow-gold transition duration-300 hover:scale-[1.03]"
            >
              Order ₹{kitchenSettings.trialThaliPrice} Trial Meal
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href="#catering"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-obsidian/70 px-5 py-3.5 text-xs sm:text-sm font-semibold text-ivory transition hover:border-gold hover:text-gold-light"
            >
              <UtensilsCrossed className="h-4 w-4 text-gold" />
              Catering Estimator
            </a>

            <button
              type="button"
              onClick={() => setWaiterBotOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-3 text-xs font-semibold text-gold-light transition hover:text-ivory"
            >
              <ChefHat className="h-4 w-4 text-saffron" />
              Digital Waiter →
            </button>
          </div>

          <div className="hero-editorial-in flex flex-wrap items-center gap-4 pt-1 text-xs text-ivory/65">
            <a
              href={`tel:${BRAND_INFO.primaryPhone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-gold-light"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              {BRAND_INFO.primaryPhone}
            </a>
            <span>•</span>
            <span>Managed by {BRAND_INFO.managingDirector}</span>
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
                <span className="font-display text-base font-bold text-gold-light sm:text-lg">
                  {activeDish.id === "grand-catering"
                    ? "From ₹1.5L"
                    : formatINR(activeDish.price)}
                </span>
                {activeDish.id !== "grand-catering" ? (
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        key: `hero-${activeDish.id}`,
                        id: activeDish.id,
                        name: activeDish.title,
                        variantLabel: "Featured",
                        unitPrice: activeDish.price,
                        category: "Featured",
                      })
                    }
                    className="rounded-full bg-gold px-3.5 py-1.5 text-xs font-bold text-obsidian transition hover:bg-gold-light"
                  >
                    + Add
                  </button>
                ) : (
                  <a
                    href="#catering-calculator"
                    className="rounded-full bg-gold px-3.5 py-1.5 text-xs font-bold text-obsidian"
                  >
                    Quote
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
