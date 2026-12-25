"use client";

import React from "react";
import { MapPin, ShieldCheck } from "lucide-react";
import { BRAND_INFO, KITCHEN_PILLARS } from "@/data/menuData";
import { Tilt3DCard } from "@/components/Tilt3DCard";

export function KitchenStorySection() {
  return (
    <section
      id="kitchen"
      className="bg-[#FAF8F4] text-[#181412] border-b border-[#181412]/10 py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Clean Editorial Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#181412]/12 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#8C621B]">
              Hari Om Caterers (Hari Food Hospitality) • Nagpur
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#181412] sm:text-5xl">
              Inside Hari Om Caterers Kitchen
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#181412]/75">
            <ShieldCheck className="h-4 w-4 text-emerald-700" />
            <span>FSSAI Lic. {BRAND_INFO.fssai} • 2,000+ Meals/Day</span>
          </div>
        </div>

        {/* Clean Split: Unobstructed Kitchen Photograph + 4 Hairline Rows */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <Tilt3DCard
              maxTilt={4}
              glowColor="rgba(140, 98, 27, 0.14)"
              className="relative overflow-hidden rounded-2xl border border-[#181412]/12 bg-white shadow-[0_24px_60px_rgba(24,20,18,0.1)]"
            >
              <div className="relative aspect-[4/3]">
                <img
                  src="/images/kitchen-wall.jpg"
                  alt="Hari Om Caterers (Hari Food Hospitality) Pure-Veg Banquet Kitchen in Sarvashree Nagar Nagpur"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 via-black/30 to-transparent"
                />
                <img
                  src="/images/hariom-logo-white.png"
                  alt="Hari Om Caterers Emblem"
                  style={{
                    filter:
                      "drop-shadow(0 1.5px 0 rgba(201,160,80,0.75)) drop-shadow(0 4px 10px rgba(0,0,0,0.9))",
                  }}
                  className="absolute left-4 top-3.5 h-12 w-auto object-contain"
                />
              </div>
            </Tilt3DCard>
            <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#181412]/65">
              <MapPin className="h-3.5 w-3.5 text-[#8C621B]" />
              Hari Om Caterers — Plot No. 16, Sarvashree Nagar, Near Ganpati Mandir, Nagpur
            </p>
          </div>

          <div className="lg:col-span-6 divide-y divide-[#181412]/12 border-y border-[#181412]/12">
            {KITCHEN_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="flex items-start justify-between gap-4 py-5"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-bold text-[#8C621B]">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#181412] sm:text-xl">
                      {pillar.title}
                    </h3>
                    <span className="mt-1 inline-block rounded-full border border-[#8C621B]/25 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#181412]/75">
                      {pillar.subtitle}
                    </span>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#151210] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#E5C585]">
                  {pillar.metric}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
