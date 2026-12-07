"use client";

import React from "react";
import {
  ArrowRight,
  Cake,
  Crown,
  PartyPopper,
  Sparkles,
  Users,
} from "lucide-react";
import { BRAND_INFO } from "@/data/menuData";
import { BrandLogo } from "@/components/BrandLogo";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { dispatchWhatsAppLead, formatINR } from "@/lib/whatsapp";
import { useStore } from "@/context/StoreContext";

interface PartyFormat {
  id: string;
  title: string;
  guestRange: string;
  startingAt: number;
  unitLabel: string;
  description: string;
  highlights: string[];
  badge: string;
  icon: "cake" | "party" | "users" | "crown";
}

const PARTY_FORMATS: PartyFormat[] = [
  {
    id: "house-birthday",
    title: "Birthday & House Parties",
    guestRange: "25 – 100 Guests",
    startingAt: 260,
    unitLabel: "per plate",
    badge: "Most Popular",
    icon: "cake",
    description:
      "Hot pure-veg buffet or packed party boxes delivered ready-to-serve at your home, terrace, or society hall.",
    highlights: [
      "Welcome Drink / Soup + 2 Starters",
      "Paneer Gravy, Dal, Pulao & Fulkas",
      "Gulab Jamun / Ice Cream Counter",
    ],
  },
  {
    id: "kitty-anniversary",
    title: "Anniversary, Naming & Pooja",
    guestRange: "40 – 250 Guests",
    startingAt: 280,
    unitLabel: "per plate",
    badge: "Satvik / Jain Option",
    icon: "party",
    description:
      "Pure Satvik & No-Onion-Garlic menu options crafted in dedicated vessels for family celebrations and poojas.",
    highlights: [
      "Dedicated Jain / Satvik Preparation",
      "Live Chaat & South Indian Stalls",
      "Uniformed Serving Staff Available",
    ],
  },
  {
    id: "corporate-events",
    title: "Corporate & Office Events",
    guestRange: "25 – 500+ Guests",
    startingAt: 240,
    unitLabel: "per plate",
    badge: "On-Time Guarantee",
    icon: "users",
    description:
      "Seamless executive buffet setups & conference lunches for Nagpur offices, schools, coaching institutes, and govt meets.",
    highlights: [
      "GST / Official Billing Support",
      "Executive Chafing Dish Setup",
      "Zero-Disruption Punctual Service",
    ],
  },
  {
    id: "grand-weddings",
    title: "Weddings & Grand Receptions",
    guestRange: "500 – 1,500+ Plates",
    startingAt: 150000,
    unitLabel: "500-plate package",
    badge: "10% Extra Buffer Free",
    icon: "crown",
    description:
      "Full turnkey royal pure-veg banquets with Basic, Standard & Platinum multi-cuisine spreads across Nagpur.",
    highlights: [
      "Live Chaat, Dosa & Tandoor Counters",
      "5-Salad Bar & Royal Dessert Station",
      "Complimentary +10% Food Buffer",
    ],
  },
];

const ICON_MAP = {
  cake: Cake,
  party: PartyPopper,
  users: Users,
  crown: Crown,
};

export function PartyEventsSection() {
  const { selectedZone } = useStore();

  const handlePartyInquiry = (format: PartyFormat) => {
    const estValue =
      format.id === "grand-weddings" ? format.startingAt : format.startingAt * 50;

    void dispatchWhatsAppLead({
      leadType: "catering",
      zone: selectedZone,
      estimatedValue: estValue,
      details: `${BRAND_INFO.cateringBrandName} • ${format.title} (${format.guestRange})`,
      source: "party_events_section",
      message: `Namaste *${BRAND_INFO.cateringBrandName}* (${BRAND_INFO.name})! 🎉\nI want to book catering for an upcoming party/event:\n• *Event Category:* ${format.title}\n• *Expected Guests:* ${format.guestRange}\n• *Location:* ${selectedZone}, Nagpur\nPlease share menu options & availability.`,
    });
  };

  return (
    <section
      id="party-caterers"
      className="relative overflow-hidden bg-gradient-to-b from-[#5A150E] via-[#450F0A] to-[#2F0A07] pt-20 text-ivory sm:pt-28"
    >
      {/* Zero-Cost CSS Sandstone & Gold Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(228,186,134,0.16)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto w-full max-w-[1520px] px-4 pb-20 sm:px-8 lg:px-12 space-y-12">
        {/* Sub-Brand Introduction Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-gold/20 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-light">
              <Sparkles className="h-3.5 w-3.5 text-saffron" />
              Party &amp; Event Wing of {BRAND_INFO.name}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <BrandLogo variant="dark" size={52} showWordmark={false} />
              <div>
                <h2 className="font-display text-4xl font-bold tracking-tight text-ivory sm:text-5xl">
                  <span className="gold-text-gradient italic font-semibold">
                    {BRAND_INFO.cateringBrandName}
                  </span>{" "}
                  — Parties &amp; Events
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-ivory/55">
                  Dedicated Sub-Brand for Celebrations, House Parties &amp;
                  Grand Events
                </p>
              </div>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-ivory/75 sm:text-base">
              Ordering for a birthday, house party, pooja, corporate meet, or
              wedding? Book exclusively through{" "}
              <strong className="text-gold-light">
                {BRAND_INFO.cateringBrandName}
              </strong>{" "}
              for effortless 25-to-1,500+ plate pure-veg hospitality.
            </p>
          </div>

          <a
            href="#catering-calculator"
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 text-xs font-bold text-obsidian shadow-gold transition hover:scale-105"
          >
            Open Party Budget Estimator
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* 4 Tailored Party & Event Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PARTY_FORMATS.map((format) => {
            const Icon = ICON_MAP[format.icon];
            return (
              <Tilt3DCard
                key={format.id}
                maxTilt={5}
                className="gold-shimmer-border flex flex-col justify-between rounded-3xl bg-[#270A07]/90 p-6 transition hover:shadow-gold"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold/15 text-gold-light border border-gold/30">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-obsidian px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-light border border-gold/25">
                      {format.badge}
                    </span>
                  </div>

                  <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    {format.guestRange}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-ivory">
                    {format.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ivory/65">
                    {format.description}
                  </p>

                  <div className="mt-4 border-y border-gold/15 py-3">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-ivory/50">
                      Starts From
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-2xl font-bold text-gold-light">
                        {formatINR(format.startingAt)}
                      </span>
                      <span className="text-[11px] text-ivory/60">
                        {format.unitLabel}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5 text-xs text-ivory/80">
                    {format.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handlePartyInquiry(format)}
                  className="mt-6 w-full rounded-full border border-gold/45 bg-gold/10 py-3 text-xs font-bold text-gold-light transition hover:bg-gold hover:text-obsidian"
                >
                  Book via {BRAND_INFO.cateringBrandName} →
                </button>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
