"use client";

import React from "react";
import { MapPin, ShieldCheck } from "lucide-react";
import { BRAND_INFO, KITCHEN_PILLARS } from "@/data/menuData";
import { Tilt3DCard } from "@/components/Tilt3DCard";

export function KitchenStorySection() {
  return (
    <section
      id="kitchen"
      className="bg-[#FAF6EE] text-[#1F1714] border-b border-[#1F1714]/10 py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Clean Editorial Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#1F1714]/12 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#7C2D12]">
              Craft &amp; Hygiene Standards
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#1F1714] sm:text-5xl">
              Inside Our Sarvashree Nagar Kitchen
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1F1714]/75">
            <ShieldCheck className="h-4 w-4 text-emerald-700" />
            <span>FSSAI Lic. {BRAND_INFO.fssai} • 2,000+ Meals/Day</span>
          </div>
        </div>

        {/* Clean Split: Unobstructed Kitchen Photograph + 4 Hairline Rows */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <Tilt3DCard
              maxTilt={4}
              glowColor="rgba(124, 45, 18, 0.14)"
              className="overflow-hidden rounded-2xl border border-[#1F1714]/12 bg-white shadow-[0_24px_60px_rgba(31,23,20,0.1)]"
            >
              <div className="aspect-[4/3]">
                <img
                  src="/images/kitchen-wall.jpg"
                  alt="Hari Food Hospitality Pure-Veg Banquet Kitchen in Sarvashree Nagar Nagpur"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </Tilt3DCard>
            <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#1F1714]/65">
              <MapPin className="h-3.5 w-3.5 text-[#7C2D12]" />
              Plot No. 16, Sarvashree Nagar, Near Ganpati Mandir, Nagpur
            </p>
          </div>

          <div className="lg:col-span-6 divide-y divide-[#1F1714]/12 border-y border-[#1F1714]/12">
            {KITCHEN_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="flex items-start justify-between gap-4 py-5"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-sm font-bold text-[#7C2D12] mt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#1F1714] sm:text-xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#1F1714]/70">
                      {pillar.description}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[10.5px] font-bold uppercase tracking-wider text-[#7C2D12]">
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
