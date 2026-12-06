"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { BRAND_INFO } from "@/data/menuData";
import { CutoffCountdownBanner } from "@/components/CutoffCountdownBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileNavigationAndCart } from "@/components/OrderSidebarAndMobileBars";
import { WaiterBotDrawer } from "@/components/WaiterBotDrawer";
import { PauseMealModal } from "@/components/PauseMealModal";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import {
  Heritage3DCaravanBorder,
  HeritageFrieze,
} from "@/components/HeritageFrieze";
import { dispatchWhatsAppLead, formatINR } from "@/lib/whatsapp";

export interface SeoHighlightCard {
  badge: string;
  title: string;
  priceText: string;
  unitText: string;
  description: string;
  bullets: string[];
  whatsappMessage: string;
  estimatedValue: number;
  leadType: "tiffin" | "catering" | "bulk_box";
}

export interface SeoFaqItem {
  q: string;
  a: string;
}

interface SeoLandingShellProps {
  eyebrow: string;
  headline: string;
  highlightText: string;
  subheadline: string;
  heroImage: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryWhatsAppText: string;
  secondaryEstimatedValue: number;
  secondaryLeadType: "tiffin" | "catering" | "bulk_box";
  cards: SeoHighlightCard[];
  localAreas: string[];
  faqs: SeoFaqItem[];
  sourceSlug: string;
}

export function SeoLandingShell({
  eyebrow,
  headline,
  highlightText,
  subheadline,
  heroImage,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryWhatsAppText,
  secondaryEstimatedValue,
  secondaryLeadType,
  cards,
  localAreas,
  faqs,
  sourceSlug,
}: SeoLandingShellProps) {
  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <CutoffCountdownBanner />
      <Navbar />

      <main>
        {/* Hero Band */}
        <section className="relative overflow-hidden bg-obsidian-radial py-16 sm:py-24">
          <div className="mx-auto grid w-full max-w-[1520px] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                <span>{eyebrow}</span>
              </div>

              <h1 className="font-display text-4xl font-bold leading-tight text-ivory sm:text-5xl xl:text-6xl">
                {headline}{" "}
                <span className="gold-text-gradient italic font-semibold">
                  {highlightText}
                </span>
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-ivory/80 sm:text-base">
                {subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    void dispatchWhatsAppLead({
                      leadType: secondaryLeadType,
                      estimatedValue: secondaryEstimatedValue,
                      details: `SEO Landing Inquiry (${sourceSlug})`,
                      source: sourceSlug,
                      message: secondaryWhatsAppText,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 text-xs font-bold text-obsidian shadow-gold transition hover:scale-105"
                >
                  Book Instantly on WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </button>

                <Link
                  href={primaryCtaHref}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-obsidian-card px-6 py-3.5 text-xs font-bold text-gold-light transition hover:bg-gold/15"
                >
                  {primaryCtaLabel}
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-ivory/65">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-gold" />
                  {BRAND_INFO.primaryPhone}
                </span>
                <span>•</span>
                <span>FSSAI {BRAND_INFO.fssai}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-saffron" />
                  Sarvashree Nagar, Nagpur
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Tilt3DCard className="gold-shimmer-border overflow-hidden rounded-[2rem] bg-obsidian-card p-2.5 shadow-obsidian">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <img
                    src={heroImage}
                    alt={`${headline} ${highlightText} - Hari Food Hospitality Nagpur`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between text-xs">
                    <span className="font-serif text-lg font-bold text-ivory">
                      Hari Food Hospitality
                    </span>
                    <span className="rounded-full bg-emerald-herb px-3 py-1 font-bold text-ivory">
                      100% Pure Veg
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </section>

        {/* Sandstone Heritage Packages & FAQs */}
        <section className="relative bg-gradient-to-b from-[#FAF1E4] via-[#F4E3CA] to-[#EBD2AE] text-bronze">
          <HeritageFrieze />
          <div className="mx-auto w-full max-w-[1520px] px-4 py-16 sm:px-8 lg:px-12 sm:py-24 space-y-14">
            {/* Highlight Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {cards.map((card) => (
                <Tilt3DCard
                  key={card.title}
                  maxTilt={5}
                  className="flex flex-col justify-between rounded-3xl border border-bronze/15 bg-white/85 p-6 shadow-sm"
                >
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-ivory-warm px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-terracotta border border-gold/35">
                      <Sparkles className="h-3 w-3" />
                      {card.badge}
                    </span>
                    <h2 className="mt-3 font-serif text-2xl font-bold text-bronze">
                      {card.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-bronze/75">
                      {card.description}
                    </p>
                    <div className="mt-4 flex items-baseline gap-2 border-y border-bronze/15 py-3">
                      <span className="font-display text-3xl font-bold text-terracotta">
                        {card.priceText}
                      </span>
                      <span className="text-xs text-bronze/65">
                        {card.unitText}
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2 text-xs text-bronze/85">
                      {card.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-herb" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      void dispatchWhatsAppLead({
                        leadType: card.leadType,
                        estimatedValue: card.estimatedValue,
                        details: `${card.title} (${card.priceText}) via ${sourceSlug}`,
                        source: sourceSlug,
                        message: card.whatsappMessage,
                      })
                    }
                    className="mt-6 w-full rounded-full bg-obsidian py-3 text-xs font-bold text-gold-light transition hover:bg-terracotta hover:text-ivory"
                  >
                    Order / Enquire ({formatINR(card.estimatedValue)}) →
                  </button>
                </Tilt3DCard>
              ))}
            </div>

            {/* Covered Nagpur Areas + FAQs */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 rounded-3xl border border-bronze/15 bg-white/80 p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta">
                  Nagpur Coverage
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-bronze">
                  Areas We Serve Daily
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {localAreas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1 rounded-full border border-bronze/15 bg-ivory px-3 py-1.5 text-xs font-semibold text-bronze"
                    >
                      <MapPin className="h-3 w-3 text-saffron" />
                      {area}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-xs text-bronze/75">
                  Kitchen Address: {BRAND_INFO.address}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta">
                  Frequently Asked Questions
                </p>
                {faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-bronze/15 bg-white/80 p-5"
                  >
                    <h3 className="font-serif text-lg font-bold text-bronze">
                      {faq.q}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-bronze/80">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Heritage3DCaravanBorder />
          <HeritageFrieze flip />
        </section>
      </main>

      <Footer />
      <MobileNavigationAndCart />
      <WaiterBotDrawer />
      <PauseMealModal />
    </div>
  );
}
