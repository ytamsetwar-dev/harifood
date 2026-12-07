"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ChefHat, Plus, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger);

interface FloatingIngredient {
  id: string;
  courseNo: string;
  name: string;
  sublabel: string;
  badge: string;
  detail: string;
  thumb: string;
  // Scroll travel deltas (desktop)
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  endRotate: number;
  desktopPos: string;
}

const INGREDIENTS: FloatingIngredient[] = [
  {
    id: "paneer",
    courseNo: "01",
    name: "Shahi Paneer",
    sublabel: "Fresh Churned Cottage Cheese",
    badge: "Pure Sunflower Oil",
    detail:
      "Velvety tomato-cashew makhani simmered with whole green cardamom & pure sunflower oil.",
    thumb: "/images/thumbs/hero-thali.jpg",
    startX: 90,
    startY: 50,
    endX: -28,
    endY: -22,
    endRotate: -6,
    desktopPos: "lg:left-2 lg:top-6",
  },
  {
    id: "dal",
    courseNo: "02",
    name: "Golden Dal Tadka",
    sublabel: "Desi Ghee & Cumin Tempered",
    badge: "Triple-Washed Lentils",
    detail:
      "Slow-cooked yellow toor & moong dal tempered fresh with roasted jeera, hing & garlic.",
    thumb: "/images/thumbs/grand-catering.jpg",
    startX: -95,
    startY: 45,
    endX: 26,
    endY: -18,
    endRotate: 6,
    desktopPos: "lg:right-2 lg:top-6",
  },
  {
    id: "rotis",
    courseNo: "03",
    name: "4 Chakki Fulkas",
    sublabel: "100% MP Sharbati Wheat",
    badge: "Soft For Hours",
    detail:
      "Stone-ground whole wheat kneaded fresh before every Lunch & Dinner slot — zero maida.",
    thumb: "/images/thumbs/mega-kitchen.jpg",
    startX: 110,
    startY: 0,
    endX: -36,
    endY: 16,
    endRotate: -8,
    desktopPos: "lg:-left-4 lg:top-1/2 lg:-translate-y-1/2",
  },
  {
    id: "pulao",
    courseNo: "04",
    name: "Saffron Jeera Pulao",
    sublabel: "Aged Long-Grain Basmati",
    badge: "Aromatic Kesar",
    detail:
      "Fluffy aged basmati steamed with roasted cumin, green peas & bay leaf.",
    thumb: "/images/thumbs/south-indian.jpg",
    startX: -110,
    startY: 0,
    endX: 34,
    endY: 18,
    endRotate: 7,
    desktopPos: "lg:-right-4 lg:top-1/2 lg:-translate-y-1/2",
  },
  {
    id: "sweet",
    courseNo: "05",
    name: "Hot Gulab Jamun",
    sublabel: "Cardamom-Kesar Syrup",
    badge: "Deluxe Signature",
    detail:
      "Melt-in-mouth khoya gulab jamun steeped in warm saffron sugar syrup.",
    thumb: "/images/thumbs/hero-banner-4k.jpg",
    startX: 70,
    startY: -70,
    endX: -18,
    endY: 44,
    endRotate: 5,
    desktopPos: "lg:left-6 lg:bottom-2",
  },
  {
    id: "spices",
    courseNo: "06",
    name: "Whole Satvik Spices",
    sublabel: "Zero Artificial Colour",
    badge: "Jain Prep Ready",
    detail:
      "Fresh coriander, kasuri methi & homemade mango pickle prepared in separate pure-veg vessels.",
    thumb: "/images/thumbs/hero-thali.jpg",
    startX: -70,
    startY: -70,
    endX: 18,
    endY: 46,
    endRotate: -5,
    desktopPos: "lg:right-6 lg:bottom-2",
  },
];

export function VirtualThali3DShowcase() {
  const { kitchenSettings, addToCart } = useStore();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const centerPlatterRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>("paneer");

  const activeIngredient =
    INGREDIENTS.find((i) => i.id === selectedId) ?? INGREDIENTS[0];

  // Trending Scroll-Exploded Dish Choreography (Desktop lg+ continuous scrub, Mobile lightweight spring bounce)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current || !stageRef.current) return;

    const isDesktop = window.innerWidth >= 1024;
    if (!isDesktop) return;

    const ctx = gsap.context(() => {
      // Bouncing & Rotating Centerpiece Platter as you scroll
      if (centerPlatterRef.current) {
        gsap.fromTo(
          centerPlatterRef.current,
          { scale: 0.78, rotateZ: -12, y: 24 },
          {
            scale: 1.04,
            rotateZ: 10,
            y: -16,
            ease: "power1.inOut",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              end: "bottom 25%",
              scrub: 0.75,
            },
          }
        );
      }

      // Each Ingredient Flies Outward & Cascades Smoothly Downward as you Scroll
      INGREDIENTS.forEach((item) => {
        const el = stageRef.current?.querySelector(
          `[data-ingredient="${item.id}"]`
        );
        if (!el) return;

        gsap.fromTo(
          el,
          {
            x: item.startX,
            y: item.startY,
            scale: 0.55,
            opacity: 0.15,
            rotation: -item.endRotate * 1.5,
          },
          {
            x: item.endX,
            y: item.endY,
            scale: 1,
            opacity: 1,
            rotation: item.endRotate,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              end: "center 38%",
              scrub: 0.85,
            },
          }
        );
      });

      // Floating Spice Sparkles rising while scrolling down
      gsap.to(".spice-ember-float", {
        y: -90,
        rotation: 45,
        stagger: 0.12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="thali-3d"
      ref={sectionRef}
      className="relative overflow-hidden border-y border-gold/15 bg-obsidian-radial py-20 text-ivory sm:py-28"
    >
      {/* Zero-Cost CSS Sandstone-Terracotta Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,157,84,0.16)_0%,transparent_68%)]"
      />

      {/* Rising Saffron & Leaf Spice Embers */}
      <span
        aria-hidden
        className="spice-ember-float pointer-events-none hidden lg:block absolute left-[18%] bottom-16 h-3 w-3 rounded-full bg-saffron opacity-75"
      />
      <span
        aria-hidden
        className="spice-ember-float pointer-events-none hidden lg:block absolute right-[20%] bottom-24 h-2.5 w-2.5 rounded-full bg-gold-light opacity-80"
      />
      <span
        aria-hidden
        className="spice-ember-float pointer-events-none hidden lg:block absolute left-[42%] bottom-10 h-2 w-2 rounded-full bg-emerald-400 opacity-70"
      />

      <div className="relative mx-auto grid w-full max-w-[1520px] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Left: Culinary Spotlight & Quick Order */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-terracotta/30 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-sandstone-light">
            <ChefHat className="h-3.5 w-3.5 text-gold-light" />
            Scroll To Unpack The Royal Thali
          </div>

          <h2 className="font-display text-4xl font-bold leading-[1.08] sm:text-5xl">
            Every Ingredient{" "}
            <span className="gold-text-gradient italic font-semibold">
              In Motion.
            </span>
          </h2>

          <p className="text-sm leading-relaxed text-ivory/75 sm:text-base">
            Watch our signature dishes spring alive from the brass platter as
            you scroll — freshly cooked in pure sunflower oil &amp; MP Sharbati
            chakki atta.
          </p>

          {/* Interactive Ingredient Pills */}
          <div className="flex flex-wrap gap-2">
            {INGREDIENTS.map((ing) => {
              const active = ing.id === selectedId;
              return (
                <button
                  key={ing.id}
                  type="button"
                  onClick={() => setSelectedId(ing.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-gold bg-gold text-obsidian shadow-sm"
                      : "border-ivory/15 bg-obsidian-card text-ivory/80 hover:border-gold/50"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-75">
                    {ing.courseNo}
                  </span>
                  <span>{ing.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active Ingredient Readout Card */}
          <motion.div
            key={activeIngredient.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            className="gold-shimmer-border flex items-center gap-4 rounded-2xl bg-obsidian-card p-4 sm:p-5"
          >
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-gold/45">
              <img
                src={activeIngredient.thumb}
                alt={activeIngredient.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-saffron-light">
                  {activeIngredient.sublabel}
                </span>
                <span className="rounded-full bg-emerald-herb/25 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                  {activeIngredient.badge}
                </span>
              </div>
              <h3 className="mt-0.5 font-serif text-xl font-bold text-ivory">
                {activeIngredient.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ivory/70">
                {activeIngredient.detail}
              </p>
            </div>
          </motion.div>

          <button
            type="button"
            onClick={() =>
              addToCart({
                key: "deluxe-thali-motion",
                id: "deluxe-thali",
                name: "Deluxe Paneer & Sweet Thali Box",
                variantLabel: "Chef's Signature",
                unitPrice: kitchenSettings.deluxeThaliPrice,
                category: "Daily Thali",
              })
            }
            className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 text-xs font-bold text-obsidian shadow-gold transition hover:scale-105"
          >
            <Plus className="h-4 w-4" />
            Order Deluxe Thali ({formatINR(kitchenSettings.deluxeThaliPrice)})
          </button>
        </div>

        {/* Right: Scroll-Exploded Flying Ingredients + Bouncing Brass Platter */}
        <div
          ref={stageRef}
          className="lg:col-span-7 relative flex flex-col items-center justify-center py-4 lg:min-h-[540px]"
        >
          {/* Central Bouncing Platter */}
          <motion.div
            ref={centerPlatterRef}
            initial={{ scale: 0.85, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ type: "spring", stiffness: 170, damping: 16 }}
            className="relative z-10 h-60 w-60 rounded-full border-[3px] border-gold/80 bg-obsidian shadow-[0_32px_80px_rgba(0,0,0,0.85),0_0_50px_rgba(200,157,84,0.22)] sm:h-80 sm:w-80"
          >
            <img
              src="/images/hero-thali.jpg"
              alt="Hari Food Hospitality Bouncing Royal Brass Thali"
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-full object-cover"
            />
            <div className="pointer-events-none absolute -inset-4 rounded-full border border-dashed border-gold/30" />
          </motion.div>

          {/* Desktop Flying Ingredient Cards (Scroll-driven radial burst) */}
          <div className="hidden lg:block">
            {INGREDIENTS.map((ing) => {
              const isSelected = ing.id === selectedId;
              return (
                <button
                  key={ing.id}
                  type="button"
                  data-ingredient={ing.id}
                  onClick={() => setSelectedId(ing.id)}
                  className={`absolute ${ing.desktopPos} z-20 flex items-center gap-2.5 rounded-2xl border px-3 py-2 text-left shadow-obsidian transition-colors ${
                    isSelected
                      ? "border-gold bg-terracotta text-ivory shadow-gold"
                      : "border-gold/35 bg-[#1C0A08]/95 text-ivory hover:border-gold"
                  }`}
                >
                  <img
                    src={ing.thumb}
                    alt={ing.name}
                    loading="lazy"
                    decoding="async"
                    className="h-10 w-10 rounded-full border border-gold/50 object-cover shrink-0"
                  />
                  <div>
                    <p className="text-xs font-bold leading-tight whitespace-nowrap">
                      {ing.name}
                    </p>
                    <p className="text-[10px] text-gold-light whitespace-nowrap">
                      {ing.badge}
                    </p>
                  </div>
                  {isSelected && (
                    <Sparkles className="h-3.5 w-3.5 text-gold-light shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile Crisp Spring-Bounce 2-Column Ingredient Cards (Makhan 60fps!) */}
          <div className="mt-6 grid w-full grid-cols-2 gap-2.5 lg:hidden">
            {INGREDIENTS.map((ing, idx) => {
              const isSelected = ing.id === selectedId;
              return (
                <motion.button
                  key={ing.id}
                  type="button"
                  onClick={() => setSelectedId(ing.id)}
                  initial={{ opacity: 0, y: 18, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 18,
                    delay: idx * 0.05,
                  }}
                  className={`flex items-center gap-2 rounded-2xl border p-2.5 text-left transition ${
                    isSelected
                      ? "border-gold bg-terracotta/90 text-ivory"
                      : "border-gold/30 bg-obsidian-card text-ivory/85"
                  }`}
                >
                  <img
                    src={ing.thumb}
                    alt={ing.name}
                    loading="lazy"
                    decoding="async"
                    className="h-9 w-9 rounded-full border border-gold/45 object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold truncate">{ing.name}</p>
                    <p className="text-[9px] text-gold-light truncate">
                      {ing.badge}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
