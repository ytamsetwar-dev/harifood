"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Tilt3DCard } from "@/components/Tilt3DCard";

interface CelebrationCard {
  no: string;
  tab: "banquets" | "short" | "snacks" | "trays";
  title: string;
  range: string;
  price: string;
  image: string;
  tags: string[];
}

const CELEBRATIONS: CelebrationCard[] = [
  {
    no: "01",
    tab: "banquets",
    title: "Weddings & Receptions",
    range: "500 – 1,500+ Plates",
    price: "From ₹1.5L",
    image: "/images/grand-catering.jpg",
    tags: ["+10% Buffer", "5-Salad Bar", "Live Stalls"],
  },
  {
    no: "02",
    tab: "short",
    title: "Short Party Combos",
    range: "15 – 100 Guests",
    price: "₹10k – ₹28k",
    image: "/images/hero-banner-4k.jpg",
    tags: ["10 Menus", "Birthdays", "Zero Hassle"],
  },
  {
    no: "03",
    tab: "snacks",
    title: "Snacks & Hi-Tea",
    range: "25 – 200 Guests",
    price: "₹200 – ₹250",
    image: "/images/south-indian.jpg",
    tags: ["5 Options", "Free Water", "Tea & Coffee"],
  },
  {
    no: "04",
    tab: "trays",
    title: "Box-Packed Veg Trays",
    range: "Corporate & Bulk",
    price: "₹120 – ₹360",
    image: "/images/hero-thali.jpg",
    tags: ["9 Trays", "Vardhadi", "Upavas & Diet"],
  },
];

export function PartyEventsSection() {
  const openTabInCatalogue = (tab: CelebrationCard["tab"]) => {
    window.dispatchEvent(new CustomEvent("select-menu-tab", { detail: tab }));
    document
      .getElementById("catering-menus")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="party-caterers"
      className="bg-[#FAF8F4] text-[#181412] border-b border-[#181412]/10 py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#8C621B]">
              Pick Your Occasion
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#181412] sm:text-4xl">
              Pure-Veg Formats at a Glance
            </h2>
          </div>
          <a
            href="#catering-calculator"
            className="text-xs font-semibold text-[#8C621B] hover:underline"
          >
            Calculate Budget &amp; Check Date →
          </a>
        </div>

        {/* 3D Visual Photo Occasion Deck */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CELEBRATIONS.map((item) => (
            <Tilt3DCard
              key={item.no}
              maxTilt={6}
              glowColor="rgba(140, 98, 27, 0.16)"
              className="group overflow-hidden rounded-2xl border border-[#181412]/12 bg-white shadow-[0_12px_32px_rgba(24,20,18,0.06)] transition hover:border-[#C9A050] hover:shadow-[0_20px_44px_rgba(140,98,27,0.16)]"
            >
              <button
                type="button"
                onClick={() => openTabInCatalogue(item.tab)}
                className="flex h-full w-full flex-col justify-between text-left"
              >
                <div>
                  <div className="relative h-40 w-full overflow-hidden bg-[#0C0A09]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09]/85 via-[#0C0A09]/15 to-transparent" />
                    <div className="absolute left-3.5 right-3.5 top-3 flex items-center justify-between text-[10px]">
                      <span className="rounded-full bg-[#0C0A09]/80 px-2.5 py-0.5 font-mono font-bold text-[#E5C585] border border-[#C9A050]/40">
                        {item.no}
                      </span>
                      <span className="rounded-full bg-[#FAF8F4]/95 px-2.5 py-0.5 font-bold uppercase tracking-wider text-[#181412]">
                        {item.range}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3.5 right-3.5">
                      <span className="font-display text-2xl font-bold text-[#E5C585]">
                        {item.price}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 pb-3">
                    <h3 className="font-serif text-lg font-bold text-[#181412] transition-colors group-hover:text-[#8C621B]">
                      {item.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#181412]/10 bg-[#FAF8F4] px-2.5 py-1 text-[10.5px] font-semibold text-[#181412]/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mx-5 mb-4 mt-2 flex items-center justify-between border-t border-[#181412]/10 pt-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#181412]/60">
                    Tap to view menu
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#8C621B]">
                    Explore
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
