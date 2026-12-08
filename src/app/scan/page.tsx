"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarHeart,
  Crown,
  Flame,
  Repeat,
  ShieldCheck,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import { BRAND_INFO } from "@/data/menuData";
import { BrandLogo } from "@/components/BrandLogo";
import { useStore } from "@/context/StoreContext";
import { dispatchWhatsAppLead, formatINR } from "@/lib/whatsapp";
import { logWebsiteLead } from "@/lib/supabase";

export default function QrScanPage() {
  const { kitchenSettings, selectedZone, showToast } = useStore();
  const [hoveredStar, setHoveredStar] = useState(0);
  const [selectedStar, setSelectedStar] = useState(0);
  const [privateNote, setPrivateNote] = useState("");

  const googleReviewUrl =
    process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ||
    "https://www.google.com/search?q=Hari+Om+Caterers+Sarvashree+Nagar+Nagpur";

  const handleStarClick = (rating: number) => {
    setSelectedStar(rating);
    if (rating >= 4) {
      void logWebsiteLead({
        leadType: "feedback",
        estimatedValue: 0,
        zone: selectedZone,
        details: `QR Scan ${rating}-Star Google Review Click`,
        source: "qr_scan_page",
      });
      showToast("Thank you! Opening Google Reviews...");
      if (typeof window !== "undefined") {
        window.open(googleReviewUrl, "_blank", "noopener,noreferrer");
      }
    }
  };

  const handlePrivateFeedback = () => {
    void dispatchWhatsAppLead({
      leadType: "feedback",
      estimatedValue: 0,
      zone: selectedZone,
      details: `QR Scan ${selectedStar}-Star Private Feedback: ${privateNote || "Meal feedback"}`,
      source: "qr_scan_private",
      message: `Namaste Nikhil Sir (Hari Food Hospitality) 🙏\nScanned QR from my Tiffin / Counter & rated *${selectedStar}/5*.\nPrivate feedback so you can improve:\n"${privateNote || "Please connect with me regarding today's meal."}"`,
    });
    setPrivateNote("");
  };

  return (
    <div className="min-h-screen bg-obsidian-radial px-4 py-8 text-ivory">
      <div className="mx-auto max-w-md space-y-6">
        {/* Clean Brand Header */}
        <div className="flex flex-col items-center text-center space-y-3">
          <BrandLogo variant="dark" size={76} showWordmark={false} />
          <div>
            <h1 className="font-display text-2xl font-bold text-ivory">
              {BRAND_INFO.name}
            </h1>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Daily Mega Kitchen • {BRAND_INFO.cateringBrandName}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-herb/20 px-3.5 py-1 text-[11px] font-semibold text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>100% Pure Veg • FSSAI {BRAND_INFO.fssai}</span>
          </div>
        </div>

        {/* Today's Highlight Pill */}
        <div className="rounded-2xl border border-gold/30 bg-[#210A08] p-4 text-center">
          <p className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-saffron-light">
            <Flame className="h-3 w-3" />
            Today&apos;s Kitchen Special
          </p>
          <p className="mt-1 font-serif text-lg font-bold text-ivory">
            {kitchenSettings.todaySpecialTitle}
          </p>
        </div>

        {/* 4 Large 1-Tap Action Cards */}
        <div className="space-y-4">
          {/* 1. Repeat Today's Tiffin / Order Fast Food */}
          <div className="gold-shimmer-border rounded-3xl bg-obsidian-card p-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold-gradient text-obsidian">
                <Repeat className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-ivory">
                  Repeat Tiffin / Order Fast Food
                </h2>
                <p className="text-xs text-ivory/65">
                  Standard {formatINR(kitchenSettings.standardThaliPrice)} •
                  Deluxe {formatINR(kitchenSettings.deluxeThaliPrice)} • Dosas
                  &amp; Chinese
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  void dispatchWhatsAppLead({
                    leadType: "tiffin",
                    estimatedValue: kitchenSettings.standardThaliPrice,
                    zone: selectedZone,
                    details: "QR Scan: Repeat Today's Tiffin",
                    source: "qr_scan_repeat",
                    message: `Namaste Hari Food Hospitality! 🙏\nQR Scan Order:\nPlease repeat my *Daily Tiffin Box* for today (${kitchenSettings.todaySpecialTitle}).`,
                  })
                }
                className="rounded-xl bg-gold-gradient py-3 text-xs font-bold text-obsidian"
              >
                Repeat Tiffin →
              </button>
              <Link
                href="/tiffin#menu"
                className="inline-flex items-center justify-center gap-1 rounded-xl border border-gold/40 bg-obsidian py-3 text-xs font-bold text-gold-light"
              >
                <UtensilsCrossed className="h-3.5 w-3.5" />
                Full Menu
              </Link>
            </div>
          </div>

          {/* 2. Upgrade to Monthly PG Plan & Save */}
          <div className="gold-shimmer-border rounded-3xl bg-obsidian-card p-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-herb/30 text-emerald-300 border border-emerald-400/35">
                <Crown className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-ivory">
                  Upgrade to Monthly PG Plan &amp; Save
                </h2>
                <p className="text-xs text-ivory/65">
                  1-Time {formatINR(kitchenSettings.pgOneTimePrice)}/mo •
                  2-Time {formatINR(kitchenSettings.pgTwoTimePrice)}/mo
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                void dispatchWhatsAppLead({
                  leadType: "tiffin",
                  estimatedValue: kitchenSettings.pgTwoTimePrice,
                  zone: selectedZone,
                  details: "QR Scan: Monthly PG Plan Upgrade",
                  source: "qr_scan_pg_upgrade",
                  message: `Namaste Hari Food Hospitality! 🙏\nI scanned the QR on my meal box and want to upgrade to a *Monthly PG / Hostel Tiffin Plan* (1-Time ₹${kitchenSettings.pgOneTimePrice} / 2-Time ₹${kitchenSettings.pgTwoTimePrice}).`,
                })
              }
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-herb/25 py-3 text-xs font-bold text-emerald-200"
            >
              Start Monthly Subscription on WhatsApp
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* 3. Rate Today's Meal (4-5★ Google / 1-3★ Private Chef Feedback) */}
          <div className="gold-shimmer-border rounded-3xl bg-obsidian-card p-5 space-y-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-saffron-light">
                1-Tap Quality Check
              </p>
              <h2 className="font-serif text-xl font-bold text-ivory">
                Rate Today&apos;s Meal
              </h2>
              <p className="text-xs text-ivory/65">
                Tap a star — your feedback goes straight to Nikhil Sir!
              </p>
            </div>

            <div className="flex items-center justify-between gap-2">
              {[1, 2, 3, 4, 5].map((star) => {
                const filled = star <= (hoveredStar || selectedStar);
                return (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoveredStar(star)}
                    onMouseLeave={() => setHoveredStar(0)}
                    onClick={() => handleStarClick(star)}
                    aria-label={`Rate ${star} stars`}
                    className="flex-1 flex justify-center rounded-xl border border-gold/25 bg-obsidian py-3 transition hover:border-gold"
                  >
                    <Star
                      className={`h-6 w-6 ${
                        filled ? "fill-gold text-gold" : "text-ivory/30"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {selectedStar >= 4 && (
              <div className="rounded-xl bg-emerald-herb/25 p-3 text-center text-xs font-semibold text-emerald-200">
                Thank you!{" "}
                <a
                  href={googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-bold"
                >
                  Tap here if Google Review didn&apos;t open →
                </a>
              </div>
            )}

            {selectedStar > 0 && selectedStar <= 3 && (
              <div className="space-y-2 rounded-xl border border-saffron/40 bg-obsidian p-3">
                <p className="text-xs text-saffron-light font-semibold">
                  Tell Nikhil Sir privately so we fix this right away:
                </p>
                <textarea
                  rows={2}
                  value={privateNote}
                  onChange={(e) => setPrivateNote(e.target.value)}
                  placeholder="Write your feedback..."
                  className="w-full rounded-lg border border-ivory/15 bg-obsidian-card p-2 text-xs text-ivory"
                />
                <button
                  type="button"
                  onClick={handlePrivateFeedback}
                  className="w-full rounded-lg bg-saffron py-2 text-xs font-bold text-obsidian"
                >
                  Send Private Feedback on WhatsApp
                </button>
              </div>
            )}
          </div>

          {/* 4. Book Catering for Your Next Event */}
          <div className="gold-shimmer-border rounded-3xl bg-obsidian-card p-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-terracotta/50 text-gold-light border border-gold/35">
                <CalendarHeart className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-ivory">
                  Book Catering for Your Next Event
                </h2>
                <p className="text-xs text-ivory/65">
                  {BRAND_INFO.cateringBrandName} • 25 to 1,500+ Plates
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/#catering-calculator"
                className="inline-flex items-center justify-center rounded-xl bg-gold-gradient py-3 text-xs font-bold text-obsidian"
              >
                Build Menu PDF →
              </Link>
              <button
                type="button"
                onClick={() =>
                  void dispatchWhatsAppLead({
                    leadType: "catering",
                    estimatedValue: 150000,
                    zone: selectedZone,
                    details: "QR Scan: Catering Inquiry",
                    source: "qr_scan_catering",
                    message: `Namaste *${BRAND_INFO.cateringBrandName}* (${BRAND_INFO.name})! 🎉\nScanned QR & want to inquire about Pure Veg Party / Event Catering.`,
                  })
                }
                className="rounded-xl border border-gold/40 bg-obsidian py-3 text-xs font-bold text-gold-light"
              >
                WhatsApp Quote
              </button>
            </div>
          </div>
        </div>

        <div className="pt-2 text-center text-xs text-ivory/55 space-y-2">
          <Link href="/" className="block text-gold-light font-semibold hover:underline">
            Explore Full Hari Food Hospitality Website →
          </Link>
          <p>
            {BRAND_INFO.address} • {BRAND_INFO.primaryPhone}
          </p>
        </div>
      </div>
    </div>
  );
}
