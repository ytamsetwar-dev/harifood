"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight, ChefHat, Phone, ShieldCheck, Sparkles, UtensilsCrossed } from "lucide-react";
import { BRAND_INFO } from "@/data/menuData";
import { BrandLogo } from "@/components/BrandLogo";
import { useStore } from "@/context/StoreContext";
import { dispatchWhatsAppLead, formatINR } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger);

interface OrbitDish {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  image: string;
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
      subtitle: "Paneer Sabzi • Dal Makhani • Pulao • 4 Butter Roti • Sweet",
      price: kitchenSettings.deluxeThaliPrice,
      image: "/images/hero-thali.jpg",
      tag: "Chef's Signature",
    },
    {
      id: "south-indian",
      title: "Crispy Benne & Masala Dosa",
      subtitle: "White Butter • Drumstick Sambar • Fresh Coconut Chutney",
      price: 70,
      image: "/images/south-indian.jpg",
      tag: "South Indian Live",
    },
    {
      id: "mega-kitchen",
      title: "Standard Daily Tiffin Box",
      subtitle: "2 Seasonal Sabzi • Dal Fry • Jeera Rice • 4 Chakki Fulkas",
      price: kitchenSettings.standardThaliPrice,
      image: "/images/mega-kitchen.jpg",
      tag: "Pure Sunflower Oil",
    },
    {
      id: "grand-catering",
      title: "Royal Wedding & Banquet Feast",
      subtitle: "25 to 1,500+ Plates • +10% Complimentary Extra Food Buffer",
      price: 150000,
      image: "/images/grand-catering.jpg",
      tag: "500–1000+ Plates",
    },
  ];

  // Auto-revolving 3D dish showcase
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
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-editorial-in", {
        y: 34,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (bgParallaxRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: 16,
          scale: 1.08,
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
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 9, ry: x * 11 });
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
      className="relative min-h-[88vh] overflow-hidden bg-obsidian text-ivory flex items-center py-14 sm:py-20"
    >
      {/* Full-Bleed 4K Editorial Culinary Banner Backdrop */}
      <div
        ref={bgParallaxRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 scale-105"
      >
        <img
          src="/images/hero-banner-4k.jpg"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = "/images/hero-thali.jpg";
          }}
          alt=""
          className="h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/88 to-obsidian/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/70" />
      </div>

      {/* Subtle Ambient Gold Halo */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[10%] top-[18%] h-[28rem] w-[28rem] rounded-full bg-gold/15 blur-[140px]"
      />

      <div className="relative mx-auto grid w-full max-w-[1520px] grid-cols-1 items-center gap-14 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Left: Clean Classic Luxury Editorial Typography */}
        <div className="lg:col-span-6 space-y-7">
          <div className="hero-editorial-in flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>100% Pure Veg • FSSAI {BRAND_INFO.fssai} • Nagpur</span>
          </div>

          <h1 className="hero-editorial-in font-display text-4xl font-bold leading-[1.06] tracking-tight text-ivory sm:text-6xl xl:text-[4.15rem]">
            Pure-Veg{" "}
            <span className="gold-text-gradient italic font-semibold">
              Daily Mega Kitchen
            </span>{" "}
            &amp; Royal Catering.
          </h1>

          <p className="hero-editorial-in max-w-lg text-base leading-relaxed text-ivory/80 sm:text-lg">
            Crafted fresh every morning in Sarvashree Nagar with{" "}
            <span className="text-ivory font-semibold">Pure Sunflower Oil</span>{" "}
            and{" "}
            <span className="text-ivory font-semibold">Fresh Chakki Atta</span>.
            Homestyle ₹{kitchenSettings.standardThaliPrice} Tiffins, PG Plans,
            and Grand 1,000+ Plate Celebrations.
          </p>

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
          <div className="hero-editorial-in flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={handleTrialBook}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gold-gradient px-7 py-4 text-sm font-bold text-obsidian shadow-gold transition duration-300 hover:scale-[1.03]"
            >
              Order ₹{kitchenSettings.trialThaliPrice} Trial Meal
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href="#catering"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-obsidian/50 px-6 py-4 text-sm font-semibold text-ivory backdrop-blur-md transition hover:border-gold hover:text-gold-light"
            >
              <UtensilsCrossed className="h-4 w-4 text-gold" />
              Catering Estimator
            </a>

            <button
              type="button"
              onClick={() => setWaiterBotOpen(true)}
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-semibold text-gold-light transition hover:text-ivory"
            >
              <ChefHat className="h-4 w-4 text-saffron" />
              Digital Waiter →
            </button>
          </div>

          <div className="hero-editorial-in flex flex-wrap items-center gap-6 pt-2 text-xs text-ivory/65">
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

        {/* Right: Interactive 3D Revolving Dish Carousel Stage */}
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
              willChange: "transform",
            }}
            className="relative mx-auto flex h-[430px] max-w-lg flex-col items-center justify-center sm:h-[490px]"
          >
            {/* Outer Orbital Gold Ring */}
            <div
              aria-hidden
              style={{ transform: "rotateX(68deg) translateZ(-20px)" }}
              className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-gold/35 shadow-[0_0_60px_rgba(200,157,84,0.18)] sm:h-[420px] sm:w-[420px]"
            />
            <div
              aria-hidden
              style={{ transform: "rotateX(72deg) translateZ(-36px)" }}
              className="pointer-events-none absolute h-[390px] w-[390px] rounded-full border border-dashed border-gold/25 animate-[spin_36s_linear_infinite] sm:h-[475px] sm:w-[475px]"
            />

            {/* 3D Orbiting Dish Plates */}
            <div className="relative h-72 w-72 sm:h-80 sm:w-80">
              {orbitDishes.map((dish, idx) => {
                const offset =
                  (idx - activeDishIdx + orbitDishes.length) %
                  orbitDishes.length;
                // Position dishes in a 3D circular carousel
                const angles = [0, 90, 180, 270];
                const angleRad = (angles[offset] * Math.PI) / 180;
                const radiusX = 148;
                const radiusZ = 125;
                const x = Math.sin(angleRad) * radiusX;
                const z = Math.cos(angleRad) * radiusZ;
                const y = offset === 0 ? -10 : offset === 2 ? -24 : -6;
                const scale =
                  offset === 0 ? 1 : offset === 2 ? 0.56 : 0.72;
                const opacity =
                  offset === 0 ? 1 : offset === 2 ? 0.35 : 0.78;
                const zIndex = offset === 0 ? 30 : offset === 2 ? 10 : 20;

                return (
                  <motion.button
                    key={dish.id}
                    type="button"
                    onClick={() => setActiveDishIdx(idx)}
                    animate={{
                      x,
                      y,
                      scale,
                      opacity,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 130,
                      damping: 20,
                    }}
                    style={{
                      zIndex,
                      transform: `translateZ(${z}px)`,
                    }}
                    className={`group absolute left-1/2 top-1/2 -ml-32 -mt-32 h-64 w-64 overflow-hidden rounded-full border-2 shadow-obsidian focus:outline-none sm:-ml-36 sm:-mt-36 sm:h-72 sm:w-72 ${
                      offset === 0
                        ? "border-gold shadow-[0_24px_70px_rgba(200,157,84,0.35)]"
                        : "border-gold/30 hover:border-gold/70"
                    }`}
                  >
                    <img
                      src={dish.image}
                      alt={dish.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                    {offset === 0 && (
                      <span className="absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap rounded-full bg-obsidian/85 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-gold-light border border-gold/40 backdrop-blur-md">
                        {dish.tag}
                      </span>
                    )}
                  </motion.button>
                );
              })}

              {/* Floating Brand Logo Crest */}
              <div
                style={{ transform: "translateZ(65px)" }}
                className="pointer-events-none absolute -left-4 -top-4 z-40 sm:-left-8"
              >
                <BrandLogo variant="dark" size={72} showWordmark={false} />
              </div>
            </div>

            {/* Active Spotlight Dish Caption & 1-Tap Action */}
            <motion.div
              key={activeDish.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              style={{ transform: "translateZ(50px)" }}
              className="relative z-40 mt-4 flex w-full max-w-md items-center justify-between gap-4 rounded-2xl border border-gold/35 bg-obsidian/90 px-5 py-3.5 backdrop-blur-xl shadow-obsidian"
            >
              <div className="min-w-0">
                <p className="font-serif text-lg font-bold text-ivory truncate">
                  {activeDish.title}
                </p>
                <p className="text-[11px] text-ivory/65 truncate">
                  {activeDish.subtitle}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2.5">
                <span className="font-display text-lg font-bold text-gold-light">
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

            {/* Dish Selector Dots */}
            <div className="relative z-40 mt-3 flex items-center gap-2">
              {orbitDishes.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setActiveDishIdx(i)}
                  aria-label={`View ${d.title}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === activeDishIdx
                      ? "w-7 bg-gold"
                      : "w-2 bg-ivory/30 hover:bg-ivory/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
