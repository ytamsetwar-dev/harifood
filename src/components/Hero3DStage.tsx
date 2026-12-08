"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck, UtensilsCrossed } from "lucide-react";
import { BRAND_INFO } from "@/data/menuData";

export function Hero3DStage() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#110806] text-[#FAF6EE] py-14 sm:py-20 lg:py-24"
    >
      {/* Clean Subtle Ambient Backdrop Image with Editorial Scrim */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img
          src="/images/grand-catering.jpg"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#110806] via-[#110806]/92 to-[#110806]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#110806] via-transparent to-[#110806]/70" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Left: Calm Editorial Hospitality Typography */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 border-b border-[#D6B06A]/35 pb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D6B06A]">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            <span>100% Pure Veg • FSSAI {BRAND_INFO.fssai} • Nagpur</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#FAF6EE] sm:text-5xl xl:text-[4rem]">
            Best Pure-Veg{" "}
            <span className="gold-text-gradient italic font-semibold">
              Catering Services
            </span>{" "}
            in Nagpur.
          </h1>

          <p className="max-w-lg text-sm leading-relaxed text-[#FAF6EE]/70 sm:text-base">
            From intimate 15-guest family celebrations and curated short party
            menus to 1,500-plate grand wedding banquets crafted by{" "}
            <span className="text-[#FAF6EE] font-medium">
              {BRAND_INFO.cateringBrandName}
            </span>
            .
          </p>

          {/* Two Refined Primary Actions */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#catering-calculator"
              className="group inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 text-xs sm:text-sm font-bold text-[#110806] shadow-gold transition hover:brightness-105"
            >
              Plan Event &amp; Estimate
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#catering-menus"
              className="inline-flex items-center gap-2 rounded-full border border-[#D6B06A]/45 px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#FAF6EE] transition hover:border-[#D6B06A] hover:text-[#E5C585]"
            >
              Explore Catering Menus
            </a>
          </div>

          {/* Quiet Editorial Footer Row inside Hero */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#D6B06A]/15 pt-5 text-xs text-[#FAF6EE]/65">
            <a
              href={`tel:${BRAND_INFO.primaryPhone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#E5C585] hover:underline"
            >
              <Phone className="h-3.5 w-3.5" />
              {BRAND_INFO.primaryPhone} ({BRAND_INFO.managingDirector})
            </a>

            <Link
              href="/tiffin"
              className="inline-flex items-center gap-1.5 font-medium text-[#FAF6EE]/80 hover:text-[#E5C585] transition"
            >
              <UtensilsCrossed className="h-3.5 w-3.5 text-[#D6B06A]" />
              Daily Tiffin &amp; PG Plans →
            </Link>
          </div>
        </div>

        {/* Right: Single Clean Architectural Banquet Portrait (Zero Widget Clutter) */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-[#D6B06A]/25 bg-[#1A0D0A] shadow-[0_32px_70px_rgba(0,0,0,0.65)]">
            <div className="aspect-[4/3]">
              <img
                src="/images/hero-banner-4k.jpg"
                alt="Hari Food Hospitality Pure Veg Royal Banquet Catering Setup Nagpur"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D6B06A]/15 bg-[#150A07] px-5 py-3.5 text-xs">
              <span className="font-serif text-sm font-semibold text-[#FAF6EE]">
                Turnkey Weddings, Birthdays &amp; Corporate Banquets
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D6B06A]">
                +10% Buffer Free (500+ Plates)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
