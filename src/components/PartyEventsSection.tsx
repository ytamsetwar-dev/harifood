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
  note: string;
}

const CELEBRATIONS: CelebrationCard[] = [
  {
    no: "01",
    tab: "banquets",
    title: "Weddings & Receptions",
    range: "500 – 1,500+ Plates",
    price: "From ₹1,50,000",
    note: "Basic, Standard & Platinum spreads with +10% complimentary food buffer.",
  },
  {
    no: "02",
    tab: "short",
    title: "Short Party Combos",
    range: "15 – 100 Guests",
    price: "₹10,000 – ₹28,000",
    note: "10 curated combos for birthdays, anniversaries & family celebrations.",
  },
  {
    no: "03",
    tab: "snacks",
    title: "Snacks & Hi-Tea",
    range: "25 – 200 Guests",
    price: "₹200 – ₹250 / pax",
    note: "5 combo options with complimentary mineral water bottles included.",
  },
  {
    no: "04",
    tab: "trays",
    title: "Box-Packed Veg Trays",
    range: "Corporate & Bulk",
    price: "₹120 – ₹360 / tray",
    note: "9 hygienic options: Special Veg, Vardhadi, Diet, Upavas & Executive trays.",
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
      className="bg-[#FAF6EE] text-[#1F1714] border-b border-[#1F1714]/10 py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#7C2D12]">
              Celebrations &amp; Corporate Gatherings
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#1F1714] sm:text-4xl">
              Pure-Veg Formats for Every Occasion
            </h2>
          </div>
          <a
            href="#catering-calculator"
            className="text-xs font-semibold text-[#7C2D12] hover:underline"
          >
            Calculate Budget &amp; Check Date →
          </a>
        </div>

        {/* 3D Interactive Elevation Deck */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CELEBRATIONS.map((item) => (
            <Tilt3DCard
              key={item.no}
              maxTilt={6}
              glowColor="rgba(124, 45, 18, 0.14)"
              className="group rounded-2xl border border-[#1F1714]/12 bg-white shadow-[0_10px_30px_rgba(31,23,20,0.06)] transition hover:border-[#7C2D12]/45 hover:shadow-[0_18px_40px_rgba(124,45,18,0.12)]"
            >
              <button
                type="button"
                onClick={() => openTabInCatalogue(item.tab)}
                className="flex h-full w-full flex-col justify-between p-6 text-left"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-[#7C2D12]">
                      {item.no}
                    </span>
                    <span className="rounded-full bg-[#FAF6EE] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#1F1714]/70">
                      {item.range}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-bold text-[#1F1714] group-hover:text-[#7C2D12] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#1F1714]/70">
                    {item.note}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#1F1714]/10 pt-3">
                  <span className="font-display text-base font-bold text-[#1F1714]">
                    {item.price}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#7C2D12]">
                    Open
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
