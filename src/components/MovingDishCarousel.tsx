"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger);

interface MovingPlate {
  id: string;
  name: string;
  variant: string;
  price: number;
  image: string;
  category: string;
}

const TOP_ROW_PLATES: MovingPlate[] = [
  {
    id: "si-masala-dosa",
    name: "Masala Dosa",
    variant: "Single",
    price: 60,
    image: "/images/thumbs/south-indian.jpg",
    category: "South Indian",
  },
  {
    id: "deluxe-thali",
    name: "Deluxe Paneer Thali",
    variant: "Box",
    price: 120,
    image: "/images/thumbs/hero-thali.jpg",
    category: "Daily Thali",
  },
  {
    id: "ic-chilli-paneer",
    name: "Chilli Paneer",
    variant: "Full",
    price: 150,
    image: "/images/thumbs/grand-catering.jpg",
    category: "Indo-Chinese",
  },
  {
    id: "si-benne-dosa",
    name: "Benne Butter Dosa",
    variant: "Single",
    price: 70,
    image: "/images/thumbs/south-indian.jpg",
    category: "South Indian",
  },
  {
    id: "standard-thali",
    name: "Standard Veg Thali",
    variant: "Box",
    price: 80,
    image: "/images/thumbs/mega-kitchen.jpg",
    category: "Daily Thali",
  },
];

const BOTTOM_ROW_PLATES: MovingPlate[] = [
  {
    id: "pf-pizza-paneer-tikka",
    name: "Paneer Tikka Pizza",
    variant: "Regular",
    price: 150,
    image: "/images/thumbs/hero-thali.jpg",
    category: "Pizza & Fast Food",
  },
  {
    id: "ic-manchurian-rice",
    name: "Manchurian Rice",
    variant: "Full",
    price: 110,
    image: "/images/thumbs/mega-kitchen.jpg",
    category: "Indo-Chinese",
  },
  {
    id: "si-paneer-cheese-dosa",
    name: "Paneer Cheese Dosa",
    variant: "Single",
    price: 150,
    image: "/images/thumbs/south-indian.jpg",
    category: "South Indian",
  },
  {
    id: "pf-pasta-white",
    name: "White Sauce Pasta",
    variant: "Bowl",
    price: 150,
    image: "/images/thumbs/grand-catering.jpg",
    category: "Pasta",
  },
  {
    id: "ic-dry-manchurian",
    name: "Dry Manchurian",
    variant: "Half",
    price: 60,
    image: "/images/thumbs/hero-thali.jpg",
    category: "Indo-Chinese",
  },
];

function PlatePill({ plate }: { plate: MovingPlate }) {
  const { addToCart } = useStore();

  return (
    <div className="group flex shrink-0 items-center gap-4 rounded-full border border-gold/25 bg-obsidian-card py-2 pl-2 pr-5 transition-transform duration-300 hover:-translate-y-1 hover:border-gold">
      <div className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-full border border-gold/50 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-105">
        <img
          src={plate.image}
          alt={plate.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="min-w-[130px]">
        <p className="text-[10px] font-bold uppercase tracking-wider text-gold-light">
          {plate.category}
        </p>
        <p className="font-serif text-base font-bold text-ivory">
          {plate.name}
        </p>
        <p className="text-xs font-semibold text-ivory/70">
          {formatINR(plate.price)} • {plate.variant}
        </p>
      </div>
      <button
        type="button"
        onClick={() =>
          addToCart({
            key: `carousel-${plate.id}-${plate.variant}`,
            id: plate.id,
            name: plate.name,
            variantLabel: plate.variant,
            unitPrice: plate.price,
            category: plate.category,
          })
        }
        aria-label={`Add ${plate.name}`}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-obsidian transition hover:scale-110 hover:bg-gold-light"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

/**
 * Scroll-Driven 3D Kinetic Dish Showcase:
 * Dishes physically glide & counter-scroll in 3D perspective as the user scrolls.
 */
export function MovingDishCarousel() {
  const containerRef = useRef<HTMLElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (isMobile) {
        // Ultra-smooth GPU CSS-marquee equivalent on mobile so touch scroll never hitches
        if (topTrackRef.current) {
          gsap.to(topTrackRef.current, {
            xPercent: -25,
            duration: 24,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
        if (bottomTrackRef.current) {
          gsap.fromTo(
            bottomTrackRef.current,
            { xPercent: -25 },
            {
              xPercent: -4,
              duration: 24,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }
          );
        }
        return;
      }

      if (topTrackRef.current) {
        gsap.fromTo(
          topTrackRef.current,
          { xPercent: -4 },
          {
            xPercent: -22,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }
      if (bottomTrackRef.current) {
        gsap.fromTo(
          bottomTrackRef.current,
          { xPercent: -22 },
          {
            xPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden border-y border-gold/15 bg-obsidian py-10 sm:py-14"
    >
      <div className="mx-auto mb-6 flex w-full max-w-[1520px] items-center justify-between px-4 sm:px-8 lg:px-12">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold-light">
          Signature Plates in Motion • Scroll to Explore
        </p>
        <a
          href="#menu"
          className="text-xs font-semibold text-ivory/70 hover:text-gold-light"
        >
          Full 33-Item Menu →
        </a>
      </div>

      <div className="space-y-4 perspective-stage">
        <div
          ref={topTrackRef}
          className="flex w-max gap-4 px-4"
          style={{ willChange: "transform" }}
        >
          {[...TOP_ROW_PLATES, ...TOP_ROW_PLATES].map((plate, i) => (
            <PlatePill key={`top-${plate.id}-${i}`} plate={plate} />
          ))}
        </div>

        <div
          ref={bottomTrackRef}
          className="flex w-max gap-4 px-4"
          style={{ willChange: "transform" }}
        >
          {[...BOTTOM_ROW_PLATES, ...BOTTOM_ROW_PLATES].map((plate, i) => (
            <PlatePill key={`bot-${plate.id}-${i}`} plate={plate} />
          ))}
        </div>
      </div>
    </section>
  );
}
