"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChefHat, Eye, Plus, Sparkles, Utensils } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/whatsapp";

interface ThaliCourse {
  id: string;
  courseNo: string;
  name: string;
  kitchenNote: string;
  badge: string;
  detail: string;
  image: string;
  pinPos: string;
  zDepth: number;
}

// 7-Course Circular Ring inspired directly by the 6-around-1 brass bowl ring on Nikhil Sir's kitchen wall
const THALI_COURSES: ThaliCourse[] = [
  {
    id: "pulao",
    courseNo: "01",
    name: "Saffron Jeera Pulao",
    kitchenNote: "Center Bowl • Aged Basmati",
    badge: "Heart of the Thali",
    detail:
      "Fragrant long-grain basmati rice steamed with roasted cumin, peas & whole bay leaf — anchoring the 7-bowl royal arrangement.",
    image: "/images/grand-catering.jpg",
    pinPos: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
    zDepth: 72,
  },
  {
    id: "paneer",
    courseNo: "02",
    name: "Shahi Paneer Sabzi",
    kitchenNote: "Fresh Churned Cottage Cheese",
    badge: "Pure Sunflower Oil",
    detail:
      "Slow-simmered in real tomato-cashew gravy with whole aromatic spices — zero palm oil, zero artificial colour.",
    image: "/images/hero-thali.jpg",
    pinPos: "left-1/2 -top-4 -translate-x-1/2",
    zDepth: 52,
  },
  {
    id: "dal",
    courseNo: "03",
    name: "Dal Tadka / Makhani",
    kitchenNote: "Desi Ghee Tempered",
    badge: "Slow Simmered",
    detail:
      "Triple-washed toor & urad lentils tempered fresh daily with roasted cumin, hing & aromatic tadka.",
    image: "/images/hero-banner-4k.jpg",
    pinPos: "-right-2 top-[22%] sm:-right-8",
    zDepth: 48,
  },
  {
    id: "sabzi",
    courseNo: "04",
    name: "Seasonal Dry Sabzi",
    kitchenNote: "Farm-Fresh Produce",
    badge: "Daily Rotating",
    detail:
      "Hand-cut seasonal vegetables tossed in mild homestyle spices using zero reused oil.",
    image: "/images/mega-kitchen.jpg",
    pinPos: "-right-2 bottom-[20%] sm:-right-8",
    zDepth: 46,
  },
  {
    id: "rotis",
    courseNo: "05",
    name: "4 Chakki Atta Fulkas",
    kitchenNote: "MP Sharbati Wheat",
    badge: "Soft For Hours",
    detail:
      "Stone-ground whole-wheat flour kneaded fresh before every Lunch & Dinner dispatch — never maida.",
    image: "/images/mega-kitchen.jpg",
    pinPos: "left-1/2 -bottom-4 -translate-x-1/2",
    zDepth: 56,
  },
  {
    id: "salad",
    courseNo: "06",
    name: "Salad, Papad & Pickle",
    kitchenNote: "Crisp Accompaniments",
    badge: "Homemade Aachar",
    detail:
      "Crunchy garden salad, roasted urad papad & traditional tangy mango pickle to balance every bite.",
    image: "/images/south-indian.jpg",
    pinPos: "-left-2 bottom-[20%] sm:-left-8",
    zDepth: 44,
  },
  {
    id: "sweet",
    courseNo: "07",
    name: "Hot Gulab Jamun",
    kitchenNote: "Traditional Mithai",
    badge: "Deluxe Thali",
    detail:
      "Golden melt-in-mouth khoya gulab jamun steeped in warm cardamom-kesar sugar syrup.",
    image: "/images/hero-thali.jpg",
    pinPos: "-left-2 top-[22%] sm:-left-8",
    zDepth: 62,
  },
];

export function VirtualThali3DShowcase() {
  const { kitchenSettings, addToCart } = useStore();
  const [elevated, setElevated] = useState(false);
  const [selectedId, setSelectedId] = useState<string>("paneer");
  const [tilt, setTilt] = useState({ rx: 8, ry: -6 });

  const activeCourse =
    THALI_COURSES.find((c) => c.id === selectedId) ?? THALI_COURSES[1];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: 6 - y * 16, ry: x * 18 });
  };

  return (
    <section
      id="thali-3d"
      className="relative overflow-hidden border-y border-gold/15 bg-obsidian-radial py-20 text-ivory sm:py-28"
    >
      {/* Warm Sandstone-Terracotta CSS Radial Glow (Zero GPU Blur Filter) */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[10%] top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(122,31,22,0.28)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto grid w-full max-w-[1520px] grid-cols-1 items-center gap-14 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Left: Fine-Dining Tasting Notes */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-terracotta/30 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-sandstone-light">
            <ChefHat className="h-3.5 w-3.5 text-gold-light" />
            7-Bowl Royal Tasting Platter
          </div>

          <h2 className="font-display text-4xl font-bold leading-[1.08] sm:text-5xl">
            Inside Our{" "}
            <span className="gold-text-gradient italic font-semibold">
              Signature Veg Thali
            </span>
          </h2>

          <p className="text-sm leading-relaxed text-ivory/75 sm:text-base">
            Inspired by the{" "}
            <strong className="text-sandstone">7-bowl royal cluster</strong>{" "}
            on our kitchen wall — six curated sides orbiting fragrant Saffron
            Jeera Pulao at the center.
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setElevated((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition ${
                elevated
                  ? "bg-terracotta text-sandstone-light border border-gold/60 shadow-gold"
                  : "border border-gold/45 bg-obsidian-card text-gold-light hover:border-gold hover:bg-gold/10"
              }`}
            >
              <Eye className="h-4 w-4" />
              {elevated ? "Classic Platter View" : "Highlight All 7 Courses"}
            </button>

            <button
              type="button"
              onClick={() =>
                addToCart({
                  key: "deluxe-thali-royal",
                  id: "deluxe-thali",
                  name: "Deluxe Paneer & Sweet Thali Box",
                  variantLabel: "Chef's Signature",
                  unitPrice: kitchenSettings.deluxeThaliPrice,
                  category: "Daily Thali",
                })
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-gold-gradient px-5 py-2.5 text-xs font-bold text-obsidian shadow-gold transition hover:scale-105"
            >
              <Plus className="h-4 w-4" />
              Order Deluxe Thali ({formatINR(kitchenSettings.deluxeThaliPrice)})
            </button>
          </div>

          {/* 7-Course Numbered Tabs */}
          <div className="flex flex-wrap gap-2">
            {THALI_COURSES.map((course) => {
              const active = course.id === selectedId;
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setSelectedId(course.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-gold bg-gold text-obsidian shadow-sm"
                      : "border-ivory/15 bg-obsidian-card text-ivory/75 hover:border-gold/50"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-70">
                    {course.courseNo}
                  </span>
                  <span>{course.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active Course Tasting Card */}
          <motion.div
            key={activeCourse.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="gold-shimmer-border flex items-center gap-4 rounded-2xl bg-obsidian-card/95 p-4 sm:p-5"
          >
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-gold/40">
              <img
                src={activeCourse.image.replace("/images/", "/images/thumbs/")}
                alt={activeCourse.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-saffron-light">
                  {activeCourse.kitchenNote}
                </span>
                <span className="rounded-full bg-emerald-herb/25 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                  {activeCourse.badge}
                </span>
              </div>
              <h3 className="mt-0.5 font-serif text-xl font-bold text-ivory">
                {activeCourse.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ivory/70">
                {activeCourse.detail}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right: 3D Tilting Photorealistic Brass Thali with 7-Course Radial Ring */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ rx: 8, ry: -6 })}
          className="lg:col-span-7 perspective-stage flex items-center justify-center py-10"
        >
          <div
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transformStyle: "preserve-3d",
              transition: "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="relative mx-auto w-full max-w-[440px]"
          >
            {/* Outer Orbital Golden Ring */}
            <div
              style={{ transform: "translateZ(-24px)" }}
              className="pointer-events-none absolute -inset-6 rounded-full border border-dashed border-gold/30 animate-[spin_42s_linear_infinite]"
            />

            {/* Photorealistic Circular Royal Brass Thali */}
            <div
              style={{ transform: "translateZ(0px)" }}
              className="relative aspect-square overflow-hidden rounded-full border-[3px] border-gold/80 bg-obsidian shadow-[0_40px_90px_rgba(0,0,0,0.85),0_0_55px_rgba(200,157,84,0.22)]"
            >
              <img
                src="/images/hero-thali.jpg"
                alt="Hari Food Hospitality Royal Pure-Veg Thali Platter"
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover transition duration-700 ${
                  elevated ? "scale-105 brightness-75" : "scale-100 brightness-90"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/25" />

              <div className="pointer-events-none absolute inset-x-0 bottom-9 text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-obsidian/80 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light backdrop-blur-md">
                  <Utensils className="h-3 w-3 text-saffron" />
                  7-Course Pure Veg Brass Thali
                </span>
              </div>
            </div>

            {/* 7 Floating Frosted-Glass Course Medallions (Shown cleanly on sm+ to prevent mobile overlap) */}
            {THALI_COURSES.map((course) => {
              const isSelected = course.id === selectedId;
              const zVal = elevated
                ? course.zDepth + 24
                : isSelected
                  ? course.zDepth + 12
                  : course.zDepth;

              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setSelectedId(course.id)}
                  style={{
                    transform: `translateZ(${zVal}px) scale(${
                      isSelected ? 1.07 : 1
                    })`,
                    transition: "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className={`hidden sm:flex absolute ${course.pinPos} items-center gap-2 rounded-full border px-3 py-1.5 transition-colors ${
                    isSelected
                      ? "border-gold bg-terracotta/95 text-sandstone-light shadow-[0_12px_30px_rgba(200,157,84,0.45)]"
                      : "border-gold/35 bg-obsidian/90 text-ivory/90 hover:border-gold"
                  }`}
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold/20 font-mono text-[10px] font-bold text-gold-light">
                    {course.courseNo}
                  </span>
                  <span className="whitespace-nowrap text-[11px] font-semibold">
                    {course.name}
                  </span>
                  {isSelected && (
                    <Sparkles className="h-3 w-3 text-gold-light shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
