"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  MapPin,
  MessageSquareHeart,
  PauseCircle,
  Search,
  Share2,
  Star,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import { BRAND_INFO, DELIVERY_ZONES } from "@/data/menuData";
import {
  Heritage3DCaravanBorder,
  HeritageFrieze,
} from "@/components/HeritageFrieze";
import { useStore } from "@/context/StoreContext";
import { dispatchWhatsAppLead } from "@/lib/whatsapp";
import { logWebsiteLead } from "@/lib/supabase";

export function GrowthRetentionSection({
  variant = "catering",
}: {
  variant?: "catering" | "tiffin";
}) {
  const { selectedZone, setSelectedZone, setPauseModalOpen, showToast } =
    useStore();

  // Delivery Zone search
  const [zoneQuery, setZoneQuery] = useState("");
  const filteredZones = DELIVERY_ZONES.filter((z) =>
    z.name.toLowerCase().includes(zoneQuery.trim().toLowerCase())
  );
  const activeZoneObj =
    DELIVERY_ZONES.find((z) => z.name === selectedZone) ?? DELIVERY_ZONES[0];

  // Referral code copy
  const [copiedCode, setCopiedCode] = useState(false);
  const referralCode = "HARI-FRIEND20";

  const copyReferral = () => {
    const shareText = `Hey! Try Hari Food Hospitality (Daily Mega Kitchen, Sarvashree Nagar Nagpur) for ₹99 Trial Meal or ₹80 Daily Thali. Use my PG referral code ${referralCode} on WhatsApp (+91 9145097535)!`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(shareText);
    }
    setCopiedCode(true);
    showToast("Referral message copied! Share with your PG / hostel friends.");
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const shareReferralWhatsApp = () => {
    void dispatchWhatsAppLead({
      leadType: "referral",
      estimatedValue: 99,
      zone: selectedZone,
      details: `PG Friend Referral Code ${referralCode} Generated`,
      source: "referral_widget",
      message: `Namaste Hari Food Hospitality! 🙏\nMy friend referred me with code *${referralCode}*.\nI'd like to claim the ₹99 Student / PG Trial Meal in ${selectedZone}.`,
    });
  };

  // 1-Click Meal Rating & Google Review Booster
  const [hoveredStar, setHoveredStar] = useState(0);
  const [selectedStar, setSelectedStar] = useState(0);
  const [privateNote, setPrivateNote] = useState("");

  const googleReviewUrl =
    process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ||
    "https://www.google.com/search?q=Hari+Om+Caterers+Sarvashree+Nagar+Nagpur";

  const handleStarClick = (rating: number) => {
    setSelectedStar(rating);
    if (rating >= 4) {
      // Log silently without opening a conflicting second WhatsApp tab
      void logWebsiteLead({
        leadType: "feedback",
        estimatedValue: 0,
        zone: selectedZone,
        details: `${rating}-Star Google Review Booster Click`,
        source: "review_booster",
      });
      showToast("Thank you! Redirecting to Google Reviews...");
      if (typeof window !== "undefined") {
        window.open(googleReviewUrl, "_blank", "noopener,noreferrer");
      }
    }
  };

  const handlePrivateFeedbackSubmit = () => {
    void dispatchWhatsAppLead({
      leadType: "feedback",
      estimatedValue: 0,
      zone: selectedZone,
      details: `Private ${selectedStar}-Star Feedback to Nikhil Sir: ${privateNote || "Taste/Service improvement"}`,
      source: "review_booster_private",
      message: `Namaste Nikhil Sir (Hari Food Hospitality) 🙏\nI rated today's meal *${selectedStar}/5* and wanted to share private feedback so you can improve:\n"${privateNote || "Please connect with me regarding today's meal."}"\nArea: ${selectedZone}`,
    });
    setPrivateNote("");
  };

  return (
    <section
      id="zones"
      className="relative bg-gradient-to-b from-[#FAF1E4] to-[#F2DEC1] text-bronze"
    >
      <HeritageFrieze />
      <div className="mx-auto w-full max-w-[1520px] px-4 py-16 sm:px-8 lg:px-12 sm:py-24 space-y-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 1. Dighori & Nagpur Delivery Zone Checker */}
          <div className="lg:col-span-7 rounded-3xl border border-ivory-border bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                  <Truck className="h-4 w-4" />
                  {variant === "catering"
                    ? "Nagpur Banquet & Event Dispatch Coverage"
                    : "Live Delivery Coverage"}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-obsidian sm:text-3xl">
                  {variant === "catering"
                    ? "Venues & Lawns Across Nagpur"
                    : "Dighori & Nagpur Zone Checker"}
                </h2>
              </div>

              <div className="relative w-full sm:w-52">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-obsidian/45" />
                <input
                  type="text"
                  value={zoneQuery}
                  onChange={(e) => setZoneQuery(e.target.value)}
                  placeholder="Search locality..."
                  className="w-full rounded-xl border border-ivory-border bg-ivory py-2 pl-8 pr-3 text-xs text-obsidian focus:border-gold focus:outline-none"
                />
              </div>
            </div>

            {/* Zone Chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {filteredZones.map((zone) => {
                const active = zone.name === selectedZone;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZone(zone.name)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? "border-obsidian bg-obsidian text-gold-light shadow-sm"
                        : "border-ivory-border bg-ivory text-obsidian/80 hover:border-gold"
                    }`}
                  >
                    <MapPin className="h-3 w-3 text-saffron" />
                    {zone.name}
                  </button>
                );
              })}
            </div>

            {/* Active Zone Telemetry Card */}
            <div className="mt-6 rounded-2xl border border-gold/40 bg-ivory-warm p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-herb">
                    {activeZoneObj.status}
                  </p>
                  <h3 className="font-serif text-2xl font-bold text-obsidian">
                    {activeZoneObj.name}, Nagpur
                  </h3>
                  <p className="text-xs text-obsidian/65">
                    {activeZoneObj.distanceLabel}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-herb px-3.5 py-1 text-xs font-bold text-ivory">
                  Delivery: {activeZoneObj.deliveryFee}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 border-t border-gold/25 pt-4 sm:grid-cols-2">
                <div className="rounded-xl bg-white p-3 border border-ivory-border">
                  <span className="block text-[10px] font-bold uppercase text-obsidian/55">
                    Lunch Arrival Window
                  </span>
                  <span className="mt-0.5 block font-semibold text-sm text-obsidian">
                    {activeZoneObj.lunchSlot}
                  </span>
                </div>
                <div className="rounded-xl bg-white p-3 border border-ivory-border">
                  <span className="block text-[10px] font-bold uppercase text-obsidian/55">
                    Dinner Arrival Window
                  </span>
                  <span className="mt-0.5 block font-semibold text-sm text-obsidian">
                    {activeZoneObj.dinnerSlot}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Right Stack: Catering->Tiffin Portal OR Tiffin Pause+Referral + 1-Click Rating */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {variant === "catering" ? (
              <div className="rounded-3xl border border-gold/40 bg-obsidian p-6 text-ivory shadow-obsidian">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
                      Dedicated Daily Kitchen Division
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold">
                      Daily Tiffins, PG Mess &amp; Fast Food?
                    </h3>
                  </div>
                  <UtensilsCrossed className="h-6 w-6 text-saffron shrink-0" />
                </div>

                <p className="mt-2 text-xs text-ivory/75">
                  Looking for ₹80 Daily Thalis, ₹99 PG Trial Meals, South Indian
                  Dosas &amp; Indo-Chinese? Visit our dedicated{" "}
                  <strong className="text-gold-light">
                    {BRAND_INFO.kitchenName}
                  </strong>{" "}
                  page.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Link
                    href="/tiffin"
                    className="inline-flex items-center justify-center rounded-xl bg-gold-gradient px-3 py-2.5 text-xs font-bold text-obsidian transition hover:brightness-110"
                  >
                    Open Tiffin &amp; Menu →
                  </Link>
                  <button
                    type="button"
                    onClick={() => setPauseModalOpen(true)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-gold/35 bg-obsidian-soft px-3 py-2.5 text-xs font-semibold text-gold-light hover:border-gold"
                  >
                    <PauseCircle className="h-3.5 w-3.5" />
                    Pause Tiffin
                  </button>
                </div>
              </div>
            ) : (
              /* Pause / Skip Meal + Referral */
              <div className="rounded-3xl border border-gold/40 bg-obsidian p-6 text-ivory shadow-obsidian">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
                      Subscriber Care &amp; PG Rewards
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold">
                      Pause Meal or Refer a Friend
                    </h3>
                  </div>
                  <PauseCircle className="h-6 w-6 text-saffron shrink-0" />
                </div>

                <p className="mt-2 text-xs text-ivory/70">
                  Travelling or fasting? Pause today&apos;s lunch/dinner in one
                  tap so your meal credit stays safe.
                </p>

                <button
                  type="button"
                  onClick={() => setPauseModalOpen(true)}
                  className="mt-4 w-full rounded-xl bg-gold-gradient py-2.5 text-xs font-bold text-obsidian transition hover:brightness-110"
                >
                  Pause / Skip Today&apos;s Tiffin →
                </button>

                {/* PG Friend Referral Code */}
                <div className="mt-5 rounded-2xl border border-gold/25 bg-obsidian-soft p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-saffron-light">
                      PG / Hostel Referral Code
                    </span>
                    <span className="rounded-full bg-emerald-herb/25 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                      ₹20 Off / Bonus
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-dashed border-gold/50 bg-obsidian px-3 py-2">
                    <code className="font-mono text-sm font-bold tracking-wider text-gold-light">
                      {referralCode}
                    </code>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={copyReferral}
                        className="inline-flex items-center gap-1 rounded-lg bg-gold/15 px-2.5 py-1 text-[11px] font-semibold text-gold-light hover:bg-gold hover:text-obsidian"
                      >
                        {copiedCode ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        {copiedCode ? "Copied" : "Copy"}
                      </button>
                      <button
                        type="button"
                        onClick={shareReferralWhatsApp}
                        className="inline-flex items-center gap-1 rounded-lg bg-saffron px-2.5 py-1 text-[11px] font-bold text-obsidian"
                      >
                        <Share2 className="h-3 w-3" />
                        Share
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 1-Click Meal Rating & Google Review Booster */}
            <div className="rounded-3xl border border-ivory-border bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-dark">
                    1-Click Meal Feedback
                  </p>
                  <h3 className="mt-0.5 font-serif text-xl font-bold text-obsidian">
                    How was today&apos;s meal?
                  </h3>
                </div>
                <MessageSquareHeart className="h-5 w-5 text-saffron" />
              </div>

              <div className="mt-4 flex items-center gap-2">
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
                      className="rounded-xl border border-ivory-border bg-ivory p-2.5 transition hover:scale-110 hover:border-gold"
                    >
                      <Star
                        className={`h-5 w-5 transition ${
                          filled
                            ? "fill-gold text-gold"
                            : "text-obsidian/30"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {selectedStar >= 4 && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-herb/10 px-3 py-2.5 text-xs font-semibold text-emerald-herb">
                  <span>
                    Thank you for the {selectedStar}-star love!
                  </span>
                  <a
                    href={googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-emerald-herb px-3 py-1 text-[11px] font-bold text-ivory hover:opacity-90"
                  >
                    Write Google Review →
                  </a>
                </div>
              )}

              {selectedStar > 0 && selectedStar <= 3 && (
                <div className="mt-3 space-y-2 rounded-xl border border-saffron/40 bg-ivory-warm p-3">
                  <p className="text-xs font-semibold text-obsidian">
                    We want to make it right immediately. Send private feedback
                    directly to Nikhil Sir:
                  </p>
                  <textarea
                    rows={2}
                    value={privateNote}
                    onChange={(e) => setPrivateNote(e.target.value)}
                    placeholder="Tell us what went wrong (spice, timing, roti)..."
                    className="w-full rounded-lg border border-ivory-border bg-white p-2 text-xs text-obsidian focus:border-gold focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handlePrivateFeedbackSubmit}
                    className="w-full rounded-lg bg-obsidian py-2 text-xs font-bold text-gold-light"
                  >
                    Send Private Feedback on WhatsApp
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Heritage3DCaravanBorder />
      <HeritageFrieze flip />
    </section>
  );
}
